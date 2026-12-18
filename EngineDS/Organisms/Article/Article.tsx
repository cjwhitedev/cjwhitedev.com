import "./article.css";

export type ArticleProps = {
  eyebrow?: string;
  title: string;
  children: React.ReactNode;
};

export const Article = ({ eyebrow, title, children }: ArticleProps) => {
  return (
    <article className="engine-article">
      {eyebrow && <p className="engine-eyebrow">{eyebrow}</p>}
      <h1>{title}</h1>
      {children}
    </article>
  );
};
