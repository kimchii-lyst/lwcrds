
import { Head, useForm } from '@inertiajs/react';
import { ArrowRight, LoaderCircle, ShieldCheck } from 'lucide-react';
import { FormEventHandler } from 'react';

import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AuthLayout from '@/layouts/auth-layout';

interface LoginForm {
    email: string;
    password: string;
    remember: boolean;
}

interface LoginProps {
    status?: string;
    canResetPassword: boolean;
}

export default function Login({ status, canResetPassword }: LoginProps) {
    const { data, setData, post, processing, errors, reset } = useForm<LoginForm>({
        email: '',
        password: '',
        remember: false,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <AuthLayout
            title="Welcome back."
            description="Sign in to access your warehouse operations and records."
        >
            <Head title="Log in" />

            <form onSubmit={submit} className="space-y-6">
                {/* Email */}
                <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-semibold text-[#34453A]">
                        Email address
                    </Label>

                    <Input
                        id="email"
                        type="email"
                        required
                        autoFocus
                        autoComplete="email"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        placeholder="name@example.com"
                        disabled={processing}
                        className="h-12 rounded-xl border-[#DDE3DA] bg-white px-4 text-sm text-[#26372C] placeholder:text-[#A1AAA1] focus-visible:border-[#527A5D] focus-visible:ring-[#527A5D]/20"
                    />

                    <InputError message={errors.email} />
                </div>

                {/* Password */}
                <div className="space-y-2">
                    <div className="flex items-center justify-between gap-3">
                        <Label htmlFor="password" className="text-sm font-semibold text-[#34453A]">
                            Password
                        </Label>

                        {canResetPassword && (
                            <TextLink
                                href={route('password.request')}
                                className="text-xs font-semibold text-[#527A5D] transition hover:text-[#173B2B]"
                            >
                                Forgot password?
                            </TextLink>
                        )}
                    </div>

                    <Input
                        id="password"
                        type="password"
                        required
                        autoComplete="current-password"
                        value={data.password}
                        onChange={(e) => setData('password', e.target.value)}
                        placeholder="Enter your password"
                        disabled={processing}
                        className="h-12 rounded-xl border-[#DDE3DA] bg-white px-4 text-sm text-[#26372C] placeholder:text-[#A1AAA1] focus-visible:border-[#527A5D] focus-visible:ring-[#527A5D]/20"
                    />

                    <InputError message={errors.password} />
                </div>

                {/* Remember me */}
                <div className="flex items-center gap-3">
                    <Checkbox
                        id="remember"
                        checked={data.remember}
                        onCheckedChange={(checked) =>
                            setData('remember', checked === true)
                        }
                        disabled={processing}
                    />

                    <Label
                        htmlFor="remember"
                        className="cursor-pointer text-sm font-medium text-[#788179]"
                    >
                        Remember me
                    </Label>
                </div>

                {/* Submit */}
                <Button
                    type="submit"
                    disabled={processing}
                    className="h-12 w-full rounded-xl bg-[#173B2B] text-sm font-semibold text-white shadow-md shadow-[#173B2B]/10 transition hover:bg-[#24543D] disabled:opacity-60"
                >
                    {processing ? (
                        <>
                            <LoaderCircle className="mr-2 size-4 animate-spin" />
                            Signing in...
                        </>
                    ) : (
                        <>
                            Log in to your account
                            <ArrowRight className="ml-2 size-4" />
                        </>
                    )}
                </Button>

                {/* Registration link */}
                <div className="pt-2 text-center text-sm text-[#828B83]">
                    Don't have an account?{' '}
                    <TextLink
                        href={route('register')}
                        className="font-semibold text-[#527A5D] transition hover:text-[#173B2B]"
                    >
                        Create one
                    </TextLink>
                </div>
            </form>

            {/* Security note */}
            <div className="mt-8 flex items-start gap-3 rounded-xl border border-[#E3E9DF] bg-[#F1F5EE] p-4">
                <ShieldCheck className="mt-0.5 size-5 shrink-0 text-[#527A5D]" />

                <div>
                    <p className="text-xs font-semibold text-[#344B38]">
                        Secure account access
                    </p>
                    <p className="mt-1 text-xs leading-5 text-[#788579]">
                        Your account provides access to the system's warehouse
                        and logistics management features.
                    </p>
                </div>
            </div>

            {status && (
                <div className="mt-5 rounded-xl border border-[#D5E6D4] bg-[#EDF5EB] p-3 text-center text-sm font-medium text-[#42694D]">
                    {status}
                </div>
            )}
        </AuthLayout>
    );
}
