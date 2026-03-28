import { useRouter } from 'next/router';
import Head from 'next/head';
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import ResourceCard from '@/components/ResourceCard';
import { getAllResources } from '@/lib/api';

export default function ResourcePage({ resources, classSlug, subjectSlug }) {
  const [search, setSearch] = useState("");

  const filteredResources = resources.filter(res => 
    res.title.toLowerCase().includes(search.toLowerCase())
  );

  const pageTitle = `Class ${classSlug} ${subjectSlug.charAt(0).toUpperCase() + subjectSlug.slice(1)} Notes - Fundaclass Academy`;

  return (
    <div className="min-h-screen bg-gray-50">
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={`Download free ${subjectSlug} resources for Class ${classSlug}.`} />
      </Head>

      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 capitalize">
              Class {classSlug} - {subjectSlug}
            </h1>
            <p className="text-gray-600">Access high-quality study materials and test papers.</p>
          </div>

          <input
            type="text"
            placeholder="Search chapters or topics..."
            className="w-full md:w-80 p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {filteredResources.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResources.map((res, i) => (
              <ResourceCard key={i} resource={res} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No resources found for this category yet.</p>
          </div>
        )}
      </main>
    </div>
  );
}

export async function getStaticPaths() {
  // Define the common routes for Phase 1
  const paths = [
    { params: { classSlug: '9', subjectSlug: 'science' } },
    { params: { classSlug: '10', subjectSlug: 'maths' } },
    { params: { classSlug: '12', subjectSlug: 'physics' } },
    // etc...
  ];
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const allResources = await getAllResources();
  const resources = allResources.filter(
    r => r.class === params.classSlug && r.subject.toLowerCase() === params.subjectSlug
  );

  return {
    props: {
      resources,
      classSlug: params.classSlug,
      subjectSlug: params.subjectSlug
    }
  };
}