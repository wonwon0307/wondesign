import { Callout } from "@wondesign/ui/Callout";
import { CodeBlock, CopyCodeButton } from "@wondesign/ui/CodeBlock";
import { Divider } from "@wondesign/ui/Divider";
import { Heading } from "@wondesign/ui/Heading";
import { Hyperlink } from "@wondesign/ui/Hyperlink";
import { InlineCode } from "@wondesign/ui/InlineCode";
import { Paragraph } from "@wondesign/ui/Paragraph";

import { styles } from "./styles.css";

interface Props {
  children: React.ReactNode;
  id?: string;
}

interface PreProps {
  children: React.ReactElement<{ children: string; className?: string }>;
}

export const mdxComponents = {
  h1: ({ children, id }: Props) => (
    <Heading level={1} className={styles.h1} id={id}>
      {children}
    </Heading>
  ),
  h2: ({ children, id }: Props) => (
    <Heading level={2} className={styles.heading} id={id}>
      {children}
    </Heading>
  ),
  h3: ({ children, id }: Props) => (
    <Heading level={3} className={styles.heading} id={id}>
      {children}
    </Heading>
  ),
  h4: ({ children, id }: Props) => (
    <Heading level={4} className={styles.heading} id={id}>
      {children}
    </Heading>
  ),
  h5: ({ children, id }: Props) => {
    if (process.env.NODE_ENV !== "production") {
      console.warn("h5 heading is not supported. rendering as h4 instead.");
    }
    return (
      <Heading level={4} className={styles.heading} id={id}>
        {children}
      </Heading>
    );
  },
  h6: ({ children, id }: Props) => {
    if (process.env.NODE_ENV !== "production") {
      console.warn("h6 heading is not supported. rendering as h4 instead.");
    }
    return (
      <Heading level={4} className={styles.heading} id={id}>
        {children}
      </Heading>
    );
  },
  hr: (props: Props) => <Divider {...props} className={styles.separator} />,
  p: (props: Props) => <Paragraph {...props} />,
  a: (props: Props) => <Hyperlink {...props} appearance="primary" />,
  code: (props: Props) => <InlineCode {...props} />,
  pre: ({ children, ...rest }: PreProps) => {
    const code = children.props.children.replace(/\n$/, "");
    const language = children.props.className?.replace("language-", "");

    return (
      <div className={styles.codeBlock}>
        <CodeBlock {...rest} code={code} lang={language} />
        <CopyCodeButton code={code} className={styles.copyButton} />
      </div>
    );
  },
  blockquote: (props: Props) => (
    <Callout {...props} className={styles.callout} />
  ),
  ul: (props: Props) => <ul {...props} className={styles.list} />,
  ol: (props: Props) => <ol {...props} className={styles.list} />,
  li: (props: Props) => <li {...props} className={styles.listItem} />,
};
