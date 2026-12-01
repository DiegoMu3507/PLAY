-- Proyecto: TEA PLAY · Equipo Los Fresitos · schema v1.0
-- Motor: PostgreSQL 13+ (Supabase)
-- Orden de creación: user_profiles, child_profiles, games, game_sessions,
--                    progress, achievements, user_achievements, articles.
-- Corre sin pasos manuales en Supabase y en un PostgreSQL limpio:
-- en Supabase, auth.users y auth.uid() ya existen y el bloque siguiente no cambia nada;
-- en PostgreSQL local, crea un esquema auth mínimo para que las FK y las políticas RLS compilen.

CREATE SCHEMA IF NOT EXISTS auth;
CREATE TABLE IF NOT EXISTS auth.users (id UUID PRIMARY KEY);
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace
                 WHERE n.nspname = 'auth' AND p.proname = 'uid') THEN
    EXECUTE $f$CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql STABLE AS
      'SELECT nullif(current_setting(''request.jwt.claim.sub'', true), '''')::uuid'$f$;
  END IF;
END $$;

CREATE TABLE public.user_profiles (
  id          UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name        VARCHAR(100) NOT NULL,
  type        VARCHAR(10)  NOT NULL CHECK (type IN ('parent', 'child')),
  created_at  TIMESTAMPTZ  NOT NULL DEFAULT now()
);

CREATE TABLE public.child_profiles (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  parent_id   UUID NOT NULL REFERENCES public.user_profiles(id) ON DELETE CASCADE,
  name        VARCHAR(80) NOT NULL,
  birth_year  SMALLINT    NOT NULL CHECK (birth_year BETWEEN 2005 AND 2026),
  avatar      VARCHAR(16) NOT NULL DEFAULT '🧒',
  UNIQUE (parent_id, name)
);

CREATE TABLE public.games (
  id              VARCHAR(50)  PRIMARY KEY,
  name            VARCHAR(100) NOT NULL,
  description     TEXT         NOT NULL,
  age_range       VARCHAR(10)  NOT NULL CHECK (age_range IN ('4-6', '7-9', '10-12', '13-16')),
  difficulty      VARCHAR(10)  NOT NULL CHECK (difficulty IN ('facil', 'medio', 'dificil')),
  skill_category  VARCHAR(30)  NOT NULL,
  is_playable     BOOLEAN      NOT NULL DEFAULT false
);

CREATE TABLE public.game_sessions (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id           UUID        NOT NULL REFERENCES public.user_profiles(id) ON DELETE CASCADE,
  game_id           VARCHAR(50) NOT NULL REFERENCES public.games(id) ON DELETE RESTRICT,
  score             INTEGER     NOT NULL DEFAULT 0 CHECK (score >= 0),
  duration_seconds  INTEGER     NOT NULL DEFAULT 0 CHECK (duration_seconds >= 0),
  completed         BOOLEAN     NOT NULL DEFAULT false,
  played_at         TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_game_sessions_user_played ON public.game_sessions (user_id, played_at DESC);

CREATE TABLE public.progress (
  user_id       UUID        NOT NULL REFERENCES public.user_profiles(id) ON DELETE CASCADE,
  game_id       VARCHAR(50) NOT NULL REFERENCES public.games(id) ON DELETE RESTRICT,
  best_score    INTEGER     NOT NULL DEFAULT 0 CHECK (best_score >= 0),
  times_played  INTEGER     NOT NULL DEFAULT 0 CHECK (times_played >= 0),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, game_id)
);

CREATE TABLE public.achievements (
  achievement_key  VARCHAR(50)  PRIMARY KEY,
  title            VARCHAR(100) NOT NULL,
  description      VARCHAR(255) NOT NULL,
  category         VARCHAR(30)  NOT NULL
);

CREATE TABLE public.user_achievements (
  user_id          UUID        NOT NULL REFERENCES public.user_profiles(id) ON DELETE CASCADE,
  achievement_key  VARCHAR(50) NOT NULL REFERENCES public.achievements(achievement_key) ON DELETE RESTRICT,
  unlocked_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, achievement_key)
);

CREATE TABLE public.articles (
  slug             VARCHAR(80)  PRIMARY KEY,
  title            VARCHAR(150) NOT NULL,
  category         VARCHAR(30)  NOT NULL CHECK (category IN ('fundamentos', 'familia', 'escuela', 'salud', 'recursos')),
  read_time        SMALLINT     NOT NULL CHECK (read_time > 0),
  target_audience  VARCHAR(50)  NOT NULL,
  content          TEXT         NOT NULL
);

-- ------------------------------------------------------------------
-- Seguridad (RNF-02): Row Level Security, cada usuario solo ve sus filas.
-- Los catálogos (games, achievements, articles) son de solo lectura para todos.
-- ------------------------------------------------------------------
ALTER TABLE public.user_profiles     ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.child_profiles    ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.game_sessions     ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.progress          ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.games             ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.achievements      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.articles          ENABLE ROW LEVEL SECURITY;

CREATE POLICY own_profile      ON public.user_profiles     FOR ALL USING (auth.uid() = id)        WITH CHECK (auth.uid() = id);
CREATE POLICY own_children     ON public.child_profiles    FOR ALL USING (auth.uid() = parent_id) WITH CHECK (auth.uid() = parent_id);
CREATE POLICY own_sessions     ON public.game_sessions     FOR ALL USING (auth.uid() = user_id)   WITH CHECK (auth.uid() = user_id);
CREATE POLICY own_progress     ON public.progress          FOR ALL USING (auth.uid() = user_id)   WITH CHECK (auth.uid() = user_id);
CREATE POLICY own_achievements ON public.user_achievements FOR ALL USING (auth.uid() = user_id)   WITH CHECK (auth.uid() = user_id);
CREATE POLICY read_games        ON public.games        FOR SELECT USING (true);
CREATE POLICY read_achievements ON public.achievements FOR SELECT USING (true);
CREATE POLICY read_articles     ON public.articles     FOR SELECT USING (true);
