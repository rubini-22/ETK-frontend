import { PageHero } from '@/components/common/PageHero';
import { Section } from '@/components/common/Section';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export default function ForgotPasswordPage() {
  return <><PageHero title="Forgot Password" eyebrow="Secure reset flow" /><Section><div className="mx-auto grid max-w-md gap-4 rounded-lg bg-neutral-beige p-6"><Input label="Step 1 — Email" name="email" type="email" /><Input label="Step 2 — OTP" name="otp" inputMode="numeric" /><Input label="Step 3 — New Password" name="password" type="password" /><Button>Send Reset Link</Button></div></Section></>;
}
