import { projects } from '@/lib/data';
import { notFound } from 'next/navigation';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { ExternalLink, ArrowLeft } from 'lucide-react';
import GithubIcon from '@/components/ui/GithubIcon';
import Link from 'next/link';
import PageTransition from '@/components/ui/PageTransition';
import { ProjectCard } from '@/components/projects/ProjectCard';

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.id,
  }));
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find(p => p.id === slug);
  
  if (!project) {
    notFound();
  }

  const relatedProjects = projects
    .filter(p => p.id !== project.id && p.category === project.category)
    .slice(0, 3);

  return (
    <PageTransition>
      <main className="min-h-screen bg-sand text-darkgray pb-24">
        {/* Back Link */}
        <div className="pt-24 pb-8 px-6 sm:px-12 md:px-24 max-w-7xl mx-auto">
          <Link href="/projects" className="inline-flex items-center gap-2 text-cyprus hover:text-tiffany font-medium transition-colors">
            <ArrowLeft size={20} />
            Back to Projects
          </Link>
        </div>

        {/* Hero Section */}
        <section className="px-6 sm:px-12 md:px-24 mb-16 max-w-7xl mx-auto">
          <div className="relative w-full h-[400px] md:h-[500px] rounded-[2rem] overflow-hidden bg-gradient-to-br from-cyprus to-tiffany shadow-2xl flex items-center justify-center">
            {/* The actual image would go here in a real app, currently using gradient placeholder */}
            <div className="absolute inset-0 bg-darkgray/40 mix-blend-multiply" />
            <div className="relative z-10 text-center px-4">
              <Badge variant="tiffany" className="mb-6">{project.year}</Badge>
              <h1 className="text-4xl md:text-6xl font-extrabold text-sand drop-shadow-lg max-w-4xl mx-auto leading-tight">
                {project.title}
              </h1>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="px-6 sm:px-12 md:px-24 max-w-4xl mx-auto mb-24">
          <div className="bg-white/40 backdrop-blur-xl rounded-3xl p-8 md:p-12 shadow-xl border border-white/60">
            <div className="prose prose-lg prose-cyprus max-w-none mb-12">
              <h2 className="text-2xl font-bold text-cyprus mb-4">About the Project</h2>
              <p className="text-darkgray/80 leading-relaxed text-lg whitespace-pre-wrap">
                {project.longDescription}
              </p>
            </div>

            <div className="mb-12">
              <h3 className="text-xl font-bold text-cyprus mb-4">Tech Stack</h3>
              <div className="flex flex-wrap gap-3">
                {project.tags.map(tag => (
                  <Badge key={tag} variant="cyprus" className="px-4 py-1.5 text-sm">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-8 border-t border-darkgray/10">
              {project.github && (
                <Button href={project.github} variant="secondary" icon={<GithubIcon size={20} />}>
                  View Source Code
                </Button>
              )}
              {project.liveUrl && project.liveUrl !== '#' && (
                <Button href={project.liveUrl} variant="primary" icon={<ExternalLink size={20} />}>
                  Visit Live Demo
                </Button>
              )}
            </div>
          </div>
        </section>

        {/* Related Projects */}
        {relatedProjects.length > 0 && (
          <section className="px-6 sm:px-12 md:px-24 max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-cyprus mb-10 text-center">More {project.category} Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedProjects.map(related => (
                <ProjectCard key={related.id} project={related} />
              ))}
            </div>
          </section>
        )}
      </main>
    </PageTransition>
  );
}
