import * as s from "./InfoBlock.css";

type InfoBlockProps = {
  label: string;
  title: string;
  accent: string;
  text: string;
};

export const InfoBlock = ({ label, title, accent, text }: InfoBlockProps) => (
  <section className={s.section}>
    <span className={s.label}>{label}</span>
    <h2 className={s.title}>
      {title}
      <br />
      <span className={s.accent}>{accent}</span>
    </h2>
    <p className={s.text}>{text}</p>
  </section>
);
