import React from "react";
import { Card, CardContent } from "@/components/ui/card";

type Props = { title: string; excerpt: string; date?: string; slug?: string };

const BlogCard: React.FC<Props> = ({ title, excerpt, date }) => (
  <Card>
    <CardContent>
      <h4 className="font-semibold">{title}</h4>
      <p className="text-sm my-2">{excerpt}</p>
      {date && <p className="text-xs text-slate-500">{date}</p>}
    </CardContent>
  </Card>
);

export default BlogCard;
