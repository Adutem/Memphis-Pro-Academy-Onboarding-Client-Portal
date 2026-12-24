import { ExternalLink } from "lucide-react";
import { Button, FormGroup, type FormikValidation } from "@/components/form";
import { BUREAU_LOGINS, type BureauKey } from "@/constants";
import { FormSection } from "./FormSection";

/** Notice with a link to the bureau's site, then the username and password for it. */
export const BureauLoginSection = ({
  bureau,
  validation,
}: {
  bureau: BureauKey;
  validation: FormikValidation;
}) => {
  const { title, name, url, linkLabel, notice, usernameField, passwordField } = BUREAU_LOGINS[bureau];

  return (
    <div className="space-y-5">
      <div className="space-y-4 rounded-2xl border border-brand-2/30 bg-brand/10 p-5 text-sm leading-relaxed text-muted">
        <p>{notice}</p>
        <Button asChild variant="accent" size="sm">
          <a href={url} target="_blank" rel="noopener noreferrer nofollow">
            {linkLabel}
            <ExternalLink />
          </a>
        </Button>
      </div>

      <FormSection title={title}>
        <FormGroup
          type="text"
          name={usernameField}
          groupLabel={`${name} Username`}
          required
          validation={validation}
          autoComplete="off"
        />
        <FormGroup
          type="password"
          name={passwordField}
          groupLabel={`${name} Password`}
          required
          validation={validation}
          autoComplete="off"
        />
      </FormSection>
    </div>
  );
};
