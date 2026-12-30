-- Executar uma vez em Supabase > SQL Editor
alter table public.products add column if not exists video text;

-- se o bucket limitar tipos ou tamanho, permitir vídeos até 50 MB
update storage.buckets
set allowed_mime_types = case when allowed_mime_types is null then null
      else allowed_mime_types || array['video/mp4','video/webm'] end,
    file_size_limit = case when file_size_limit is null then null
      else greatest(file_size_limit, 52428800) end
where id = 'product-images';
