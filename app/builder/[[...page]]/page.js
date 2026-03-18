'use client';
import { useEffect, useState } from 'react';
import { BuilderComponent, builder, useIsPreviewing } from '@builder.io/react';

// Register all custom components
import '../components/BuilderRegistry';

// Initialize Builder with your API key
builder.init('53a24456d5454f8a8daf46d9da36e663');

export default function BuilderPage({ params }) {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const isPreviewing = useIsPreviewing();

  useEffect(() => {
    async function fetchContent() {
      const page = await builder
        .get('page', {
          url: window.location.pathname,
        })
        .promise();
      
      setContent(page);
      setLoading(false);
    }
    fetchContent();
  }, []);

  if (loading) return <div>Cargando...</div>;

  if (!content && !isPreviewing) {
    return <div>Página no encontrada</div>;
  }

  return (
    <BuilderComponent
      model="page"
      content={content}
    />
  );
}
