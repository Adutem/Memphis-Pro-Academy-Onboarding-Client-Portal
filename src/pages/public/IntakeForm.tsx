import { Button } from "@/components/form";
import {
  CreditMonitoringSection,
  DocumentsSection,
  IntakeIntro,
  IntroVideo,
  PersonalInfoSection,
  ServicesSection,
  SuccessCard,
} from "@/components/intake";
import { config } from "@/config";
import { useIntakeForm } from "@/hooks";

export default function IntakeForm() {
  const { validation, submitted, startAnother } = useIntakeForm();

  return (
    <div className="mx-auto max-w-3xl space-y-10 px-5 py-12">
      <IntakeIntro />

      {submitted ? (
        <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10">
          <SuccessCard onReset={startAnother} />
        </div>
      ) : (
        <>
          {config.intakeVideoUrl && <IntroVideo url={config.intakeVideoUrl} />}

          <form
            onSubmit={validation.handleSubmit}
            noValidate
            className="space-y-10 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10"
          >
            <PersonalInfoSection validation={validation} />
            <CreditMonitoringSection validation={validation} />
            <ServicesSection validation={validation} />
            <DocumentsSection validation={validation} />

            {/* Honeypot: hidden from people and screen readers, bots tend to fill it in */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label htmlFor="companyWebsite">Leave this field empty</label>
              <input
                id="companyWebsite"
                name="companyWebsite"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={validation.values.companyWebsite}
                onChange={validation.handleChange}
              />
            </div>

            <Button type="submit" size="lg" className="w-full" loading={validation.isSubmitting}>
              {validation.isSubmitting ? "Submitting..." : "SUBMIT"}
            </Button>
          </form>
        </>
      )}
    </div>
  );
}
