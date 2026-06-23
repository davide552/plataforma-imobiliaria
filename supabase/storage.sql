-- Execute no SQL Editor do Supabase (Dashboard → SQL Editor → New query)

-- Bucket para fotos de imóveis
INSERT INTO storage.buckets (id, name, public)
VALUES ('property-images', 'property-images', true)
ON CONFLICT (id) DO NOTHING;

-- Bucket para documentos (contratos, comprovantes — privado)
INSERT INTO storage.buckets (id, name, public)
VALUES ('documents', 'documents', false)
ON CONFLICT (id) DO NOTHING;

-- Leitura pública das imagens de imóveis
CREATE POLICY "Imagens públicas para leitura"
ON storage.objects FOR SELECT
USING (bucket_id = 'property-images');

-- Upload de imagens por usuários autenticados
CREATE POLICY "Upload de imagens autenticado"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'property-images'
  AND auth.role() = 'authenticated'
);

-- Documentos: apenas usuários autenticados
CREATE POLICY "Leitura de documentos autenticada"
ON storage.objects FOR SELECT
USING (
  bucket_id = 'documents'
  AND auth.role() = 'authenticated'
);

CREATE POLICY "Upload de documentos autenticado"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'documents'
  AND auth.role() = 'authenticated'
);
