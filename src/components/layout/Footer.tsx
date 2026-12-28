import { ClaudeSpark } from "@/components/icons/brands";
import { contact } from "@/content/contact";
import { profile } from "@/content/profile";
import { getDictionary } from "@/i18n/dictionaries";

export async function Footer() {
  const { footer } = await getDictionary();

  return (
    <footer className="border-t border-border py-8">
      <p className="container-page text-center text-sm text-muted">
        {footer.madeBy}{" "}
        <a
          href={contact.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 transition-colors hover:text-accent"
        >
          {profile.name}
        </a>{" "}
        {footer.with}{" "}
        <span role="img" aria-label={footer.coffee}>
          ☕
        </span>{" "}
        {footer.and}{" "}
        <span
          role="img"
          aria-label="Claude"
          className="inline-block align-[-2px]"
        >
          <ClaudeSpark className="size-4" />
        </span>
      </p>
    </footer>
  );
}
