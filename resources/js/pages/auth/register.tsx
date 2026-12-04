import { Head, useForm } from '@inertiajs/react';
import { ArrowRight, LoaderCircle, UserPlus } from 'lucide-react';
import { FormEventHandler } from 'react';

import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AuthLayout from '@/layouts/auth-layout';

interface RegisterForm {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
}

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm<RegisterForm>({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <AuthLayout
            title="Create your account."
            description="Register to get started with LWCRDS and manage your warehouse operations."
        >
            <Head title="Create Account" />

            <form onSubmit={submit} className="space-y-5">
                {/* Full name */}
                <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm font-semibold text-[#34453A]">
                        Full name
                    </Label>

                    <Input
                        id="name"
                        type="text"
                        required
                        autoFocus
                        autoComplete="name"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        placeholder="Enter your full name"
                        disabled={processing}
                        className="h-12 rounded-xl border-[#DDE3DA] bg-white px-4 text-sm text-[#26372C] placeholder:text-[#A1AAA1] focus-visible:border-[#527A5D] focus-visible:ring-[#527A5D]/20"
                    />

                    <InputError message={errors.name} />
                </div>

                {/* Email */}
                <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-semibold text-[#34453A]">
                        Email address
                    </Label>

                    <Input
                        id="email"
                        type="email"
                        required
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
                    <Label htmlFor="password" className="text-sm font-semibold text-[#34453A]">
                        Password
                    </Label>

                    <Input
                        id="password"
                        type="password"
                        required
                        autoComplete="new-password"
                        value={data.password}
                        onChange={(e) => setData('password', e.target.value)}
                        placeholder="Create a password"
                        disabled={processing}
                        className="h-12 rounded-xl border-[#DDE3DA] bg-white px-4 text-sm text-[#26372C] placeholder:text-[#A1AAA1] focus-visible:border-[#527A5D] focus-visible:ring-[#527A5D]/20"
                    />

                    <InputError message={errors.password} />
                </div>

                {/* Confirm password */}
                <div className="space-y-2">
                    <Label
                        htmlFor="password_confirmation"
                        className="text-sm font-semibold text-[#34453A]"
                    >
                        Confirm password
                    </Label>

                    <Input
                        id="password_confirmation"
                        type="password"
                        required
                        autoComplete="new-password"
                        value={data.password_confirmation}
                        onChange={(e) =>
                            setData('password_confirmation', e.target.value)
                        }
                        placeholder="Re-enter your password"
                        disabled={processing}
                        className="h-12 rounded-xl border-[#DDE3DA] bg-white px-4 text-sm text-[#26372C] placeholder:text-[#A1AAA1] focus-visible:border-[#527A5D] focus-visible:ring-[#527A5D]/20"
                    />

                    <InputError message={errors.password_confirmation} />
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
                            Creating account...
                        </>
                    ) : (
                        <>
                            Create account
                            <ArrowRight className="ml-2 size-4" />
                        </>
                    )}
                </Button>

                {/* Login link */}
                <div className="pt-2 text-center text-sm text-[#828B83]">
                    Already have an account?{' '}
                    <TextLink
                        href={route('login')}
                        className="font-semibold text-[#527A5D] transition hover:text-[#173B2B]"
                    >
                        Log in
                    </TextLink>
                </div>
            </form>

            {/* Registration note */}
            <div className="mt-7 flex items-start gap-3 rounded-xl border border-[#E3E9DF] bg-[#F1F5EE] p-4">
                <UserPlus className="mt-0.5 size-5 shrink-0 text-[#527A5D]" />

                <div>
                    <p className="text-xs font-semibold text-[#344B38]">
                        Account registration
                    </p>
                    <p className="mt-1 text-xs leading-5 text-[#788579]">
                        Provide your details to create an account and access the
                        LWCRDS platform.
                    </p>
                </div>
            </div>
        </AuthLayout>
    );
}
