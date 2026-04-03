import { useEffect, useState } from "react";
import { client } from "../services/sanity";

interface Project {
  _id: string;
  title: string;
  type: string;
  tags: string[];
  desc: string;
  link?: string;
  github?: string;
  image?: any;
}

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const query = `*[_type == "project"] | order(order asc)`;

    client
      .fetch(query)
      .then((data) => {
        setProjects(data);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  return { projects, loading, error };
}