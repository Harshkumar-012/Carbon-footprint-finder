CREATE TABLE public.saved_scenarios (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  device_id UUID NOT NULL,
  name TEXT NOT NULL CHECK (char_length(name) BETWEEN 1 AND 80),
  electricity NUMERIC NOT NULL DEFAULT 0 CHECK (electricity >= 0),
  car NUMERIC NOT NULL DEFAULT 0 CHECK (car >= 0),
  public_transport NUMERIC NOT NULL DEFAULT 0 CHECK (public_transport >= 0),
  waste NUMERIC NOT NULL DEFAULT 0 CHECK (waste >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX saved_scenarios_device_idx ON public.saved_scenarios (device_id, created_at DESC);
GRANT ALL ON public.saved_scenarios TO service_role;
ALTER TABLE public.saved_scenarios ENABLE ROW LEVEL SECURITY;