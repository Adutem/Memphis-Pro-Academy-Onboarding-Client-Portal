import { ExternalLink, ShieldCheck } from "lucide-react";
import { Button, FormGroup, type FormikValidation } from "@/components/form";
import { INTAKE_COPY } from "@/constants";
import { config } from "@/config";
import { FormSection } from "./FormSection";

export const CreditMonitoringSection = ({
  validation,
}: {
  validation: FormikValidation;
}) => (
  <div className="space-y-5">
    <div className="space-y-4 rounded-2xl border border-brand-2/30 bg-brand/10 p-5 text-sm leading-relaxed text-muted">
      <p>{INTAKE_COPY.creditReportNotice}</p>
      {config.creditReportUrl && (
        <Button asChild variant="accent" size="sm">
          <a
            href={config.creditReportUrl}
            target="_blank"
            rel="noopener noreferrer nofollow"
          >
            {INTAKE_COPY.creditReportCta}
            <ExternalLink />
          </a>
        </Button>
      )}
    </div>

    <FormSection title="Credit monitoring login">
      <FormGroup
        type="text"
        name="creditMonitoringService"
        groupLabel="Which Credit Monitoring do you use?"
        required
        validation={validation}
        containerClassName="sm:col-span-2"
      />
      <FormGroup
        type="text"
        name="creditMonitoringUsername"
        groupLabel="Credit Monitoring Username"
        required
        validation={validation}
        autoComplete="off"
      />
      <FormGroup
        type="password"
        name="creditMonitoringPassword"
        groupLabel="Credit Monitoring Password"
        required
        validation={validation}
        autoComplete="off"
      />
      <FormGroup
        type="password"
        name="ssn"
        groupLabel="SSN"
        required
        validation={validation}
        maxLength={4}
        digitsOnly
        inputMode="numeric"
        autoComplete="off"
        placeholder="Last 4 digits of your SSN / your secret code"
        hint="Last 4 digits of your SSN or your secret code."
        containerClassName="sm:col-span-2"
      />
    </FormSection>

    <p className="flex items-start gap-2 text-xs text-muted">
      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-2" />
      Your details are sent over an encrypted connection and used only to
      process your file.
    </p>
  </div>
);
