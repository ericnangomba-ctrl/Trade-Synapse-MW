-- Create app_role enum for user roles
CREATE TYPE public.app_role AS ENUM ('admin', 'trader', 'analyst');

-- Create user profiles table
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- Create user_roles table for role management
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role app_role NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, role)
);

-- Create brokers table
CREATE TABLE public.brokers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  contact_phone TEXT,
  contact_email TEXT,
  experience_profile TEXT,
  website_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- Create broker_ratings table
CREATE TABLE public.broker_ratings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  broker_id UUID REFERENCES public.brokers(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  review TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  UNIQUE (broker_id, user_id)
);

-- Create broker_aggregates table for ratings summary
CREATE TABLE public.broker_aggregates (
  broker_id UUID PRIMARY KEY REFERENCES public.brokers(id) ON DELETE CASCADE,
  average_rating NUMERIC(3,2) DEFAULT 0,
  total_ratings INTEGER DEFAULT 0,
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.brokers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.broker_ratings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.broker_aggregates ENABLE ROW LEVEL SECURITY;

-- Create security definer function to check roles
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  )
$$;

-- RLS Policies for profiles
CREATE POLICY "Users can view all profiles"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id);

-- RLS Policies for user_roles
CREATE POLICY "Users can view own roles"
  ON public.user_roles FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Admins can manage roles"
  ON public.user_roles FOR ALL
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- RLS Policies for brokers
CREATE POLICY "Anyone can view brokers"
  ON public.brokers FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Admins can manage brokers"
  ON public.brokers FOR ALL
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- RLS Policies for broker_ratings
CREATE POLICY "Anyone can view ratings"
  ON public.broker_ratings FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can create own ratings"
  ON public.broker_ratings FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own ratings"
  ON public.broker_ratings FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id);

-- RLS Policies for broker_aggregates
CREATE POLICY "Anyone can view broker aggregates"
  ON public.broker_aggregates FOR SELECT
  TO authenticated
  USING (true);

-- Function to handle new user creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (
    new.id,
    new.email,
    new.raw_user_meta_data->>'full_name'
  );
  
  -- Assign default 'trader' role
  INSERT INTO public.user_roles (user_id, role)
  VALUES (new.id, 'trader');
  
  RETURN new;
END;
$$;

-- Trigger for new user creation
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- Function to update broker aggregates
CREATE OR REPLACE FUNCTION public.update_broker_aggregates()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  INSERT INTO public.broker_aggregates (broker_id, average_rating, total_ratings)
  SELECT 
    broker_id,
    AVG(rating)::NUMERIC(3,2),
    COUNT(*)::INTEGER
  FROM public.broker_ratings
  WHERE broker_id = COALESCE(NEW.broker_id, OLD.broker_id)
  GROUP BY broker_id
  ON CONFLICT (broker_id)
  DO UPDATE SET
    average_rating = EXCLUDED.average_rating,
    total_ratings = EXCLUDED.total_ratings,
    updated_at = NOW();
  
  RETURN COALESCE(NEW, OLD);
END;
$$;

-- Trigger for broker rating changes
CREATE TRIGGER on_broker_rating_change
  AFTER INSERT OR UPDATE OR DELETE ON public.broker_ratings
  FOR EACH ROW EXECUTE PROCEDURE public.update_broker_aggregates();

-- Function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

-- Triggers for timestamp updates
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE PROCEDURE public.update_updated_at_column();

CREATE TRIGGER update_brokers_updated_at
  BEFORE UPDATE ON public.brokers
  FOR EACH ROW EXECUTE PROCEDURE public.update_updated_at_column();

-- Insert licensed brokers
INSERT INTO public.brokers (name, contact_phone, contact_email, experience_profile) VALUES
  ('Alliance Stockbrokers', '+265-1-820-588', 'info@alliancestockbrokers.mw', 'High frequency institutional trade specialists'),
  ('Cedar Capital', '+265-1-752-888', 'contact@cedarcapital.mw', 'Excellent for new retail investors'),
  ('Continental Capital', '+265-1-772-100', 'info@continentalcapital.mw', 'Full-service brokerage with research'),
  ('Stockbrokers Malawi Limited', '+265-1-820-300', 'info@stockbrokersmw.com', 'Leading market maker with deep liquidity');