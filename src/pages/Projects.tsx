import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ExternalLink, Github } from "lucide-react";
import { sanityClient, urlFor } from "../../client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Cursor } from "@/components/CustomCursor";
import Loader from "@/wComponents/loader";
const Projects = () => {
  const { data: projects, isLoading } = useQuery({
    queryKey: ["projects"],
    queryFn: async () => {
      const query = '*[_type == "project"] | order(_createdAt desc)';
      const data = await sanityClient.fetch(query);
      return data;
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  const truncateText = (text: string, maxLength: number) => {
    if (text.length <= maxLength) {
      return text;
    }
    return text.substring(0, maxLength) + '...';
  };

  return (
    <div className="min-h-screen p-8 max-w-7xl mx-auto">
      <Cursor />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-12"
      >
        <div className="flex justify-center items-center">
          <div className="text-center space-y-4">
            <span className="text-primary text-sm font-medium px-4 py-1 rounded-full bg-primary/10 mx-auto">
              Portfolio
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-gradient pb-1">Featured Projects</h1>
          </div>
        </div>

        {projects && projects.length === 0 && (
          <p className="text-center text-muted-foreground">
            No projects to show just yet — check back soon!
          </p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects?.map((project) => (
            <motion.div
              key={project._id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <Link to={`/projects/${project._id}`}>
                <Card className="glass-card hover-scale overflow-hidden h-full">
                  <div className="aspect-video overflow-hidden bg-muted">
                    {project.image && (
                      <img
                        src={urlFor(project.image).width(800).url()}
                        alt={project.image?.alt || project.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                      />
                    )}
                  </div>
                  <CardHeader>
                    <CardTitle>{project.title}</CardTitle>
                    {project.time && <p className="text-xs text-muted-foreground">{project.time}</p>}
                    <CardDescription>{truncateText(project.description ?? "", 160)}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies?.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 text-xs rounded-full bg-primary/10 text-primary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-4">
                      {project.live_url && (
                        <a
                          href={project.live_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-sm text-primary hover:text-primary/80"
                        >
                          <ExternalLink size={16} />
                          Live Demo
                        </a>
                      )}
                      {project.github_url && (
                        <a
                          href={project.github_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-sm text-primary hover:text-primary/80"
                        >
                          <Github size={16} />
                          Source Code
                        </a>
                        
                      )}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Projects;