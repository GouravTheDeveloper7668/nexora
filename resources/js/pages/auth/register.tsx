import { Head, Link, useForm } from '@inertiajs/react';
import {
    ArrowLeft,
    ArrowRight,
    Check,
    Code2,
    Eye,
    EyeOff,
    Github,
    LoaderCircle,
    LockKeyhole,
    Mail,
    ShieldCheck,
    Sparkles,
    Users,
    Video,
    Zap,
} from 'lucide-react';
import { FormEventHandler, useEffect, useState } from 'react';

import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface RegisterForm {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
}

interface Slide {
    image: string;
    eyebrow: string;
    title: string;
    highlight: string;
    description: string;
}

const slides: Slide[] = [
    {
        image:
            'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=2000&q=90',
        eyebrow: 'JOIN OUR COMMUNITY',
        title: 'Build Together.',
        highlight: 'In Real Time.',
        description:
            'A real-time collaborative engineering platform where teams communicate, code, learn, and build together — from anywhere.',
    },
    {
        image:
            'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=2000&q=90',
        eyebrow: 'ENGINEERING WORKSPACE',
        title: 'Ship Faster.',
        highlight: 'Together.',
        description:
            'Bring your engineering team into one connected workspace built for communication, collaboration and execution.',
    },
    {
        image:
            'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2000&q=90',
        eyebrow: 'TEAM COLLABORATION',
        title: 'Your Team.',
        highlight: 'One Workspace.',
        description:
            'Connect developers, share knowledge, solve problems and turn ideas into production-ready software.',
    },
    {
        image:
            'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=2000&q=90',
        eyebrow: 'LEARN & GROW',
        title: 'Learn Better.',
        highlight: 'Build Smarter.',
        description:
            'Practice DSA, explore architecture, collaborate on code and continuously improve your engineering skills.',
    },
];

export default function Register() {
    const {
        data,
        setData,
        post,
        processing,
        errors,
        reset,
    } = useForm<RegisterForm>({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showPasswordConfirmation, setShowPasswordConfirmation] =
        useState(false);

    const [activeSlide, setActiveSlide] = useState(0);

    /*
    |--------------------------------------------------------------------------
    | Auto carousel
    |--------------------------------------------------------------------------
    */

    useEffect(() => {
        const timer = window.setInterval(() => {
            setActiveSlide((current) =>
                current === slides.length - 1 ? 0 : current + 1,
            );
        }, 5000);

        return () => window.clearInterval(timer);
    }, []);

    /*
    |--------------------------------------------------------------------------
    | Register
    |--------------------------------------------------------------------------
    */

    const submit: FormEventHandler = (event) => {
        event.preventDefault();

        post(route('register'), {
            onFinish: () =>
                reset('password', 'password_confirmation'),
        });
    };

    const nextSlide = () => {
        setActiveSlide((current) =>
            current === slides.length - 1 ? 0 : current + 1,
        );
    };

    const previousSlide = () => {
        setActiveSlide((current) =>
            current === 0 ? slides.length - 1 : current - 1,
        );
    };

    const currentSlide = slides[activeSlide];

    return (
        <>
            <Head title="Create Account">
                <meta
                    name="description"
                    content="Create your NEXORA engineering workspace account."
                />
            </Head>

            <main className="min-h-screen overflow-hidden bg-white">
                <div className="flex min-h-screen flex-col lg:flex-row">

                    {/* =====================================================
                        LEFT — 70% CAROUSEL
                    ====================================================== */}

                    <section className="relative order-2 min-h-[620px] w-full overflow-hidden bg-[#10121B] lg:order-1 lg:min-h-screen lg:w-[70%]">

                        {/* Carousel images */}
                        {slides.map((slide, index) => (
                            <div
                                key={slide.title}
                                className={`absolute inset - 0 transition - opacity duration - 1000 ${index === activeSlide
                                    ? 'z-[1] opacity-100'
                                    : 'z-0 opacity-0'
                                    } `}
                            >
                                <img
                                    src={slide.image}
                                    alt=""
                                    className="h-full w-full object-cover"
                                />

                                {/* Dark overlay */}
                                <div className="absolute inset-0 bg-[#070910]/55" />

                                {/* Bottom gradient */}
                                <div className="absolute inset-0 bg-gradient-to-t from-[#070910] via-[#070910]/30 to-transparent" />

                                {/* Blue / purple glow */}
                                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(69,91,255,0.18),transparent_35%),radial-gradient(circle_at_80%_20%,rgba(124,58,237,0.12),transparent_30%)]" />
                            </div>
                        ))}

                        {/* Grid */}
                        <div
                            className="pointer-events-none absolute inset-0 z-[2] opacity-[0.07]"
                            style={{
                                backgroundImage:
                                    'linear-gradient(rgba(255,255,255,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.7) 1px, transparent 1px)',
                                backgroundSize: '55px 55px',
                            }}
                        />

                        {/* =================================================
                            LOGO
                        ================================================== */}

                        <div className="absolute left-6 top-6 z-20 sm:left-8 sm:top-8 lg:left-10 lg:top-10 xl:left-16 xl:top-10">
                            <Link
                                href="/"
                                className="flex items-center gap-3"
                            >
                                <div>
                                    <a
                                        href="/"
                                        className="flex items-center gap-3"
                                    >
                                        <img
                                            src="/assets/img/logo.png"
                                            alt="NEXORA"
                                            className="h-18 w-auto object-contain"
                                        />
                                    </a>
                                </div>
                            </Link>
                        </div>

                        {/* =================================================
                            CAROUSEL ARROWS
                        ================================================== */}

                        <button
                            type="button"
                            onClick={previousSlide}
                            aria-label="Previous slide"
                            className="absolute left-5 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/20 text-white backdrop-blur-md transition hover:border-white/50 hover:bg-white/10 sm:left-8 lg:left-8"
                        >
                            <ArrowLeft className="h-5 w-5" />
                        </button>

                        <button
                            type="button"
                            onClick={nextSlide}
                            aria-label="Next slide"
                            className="absolute right-5 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/20 text-white backdrop-blur-md transition hover:border-white/50 hover:bg-white/10 sm:right-8 lg:right-8"
                        >
                            <ArrowRight className="h-5 w-5" />
                        </button>

                        {/* =================================================
                            CAROUSEL CONTENT
                        ================================================== */}

                        <div className="absolute inset-x-0 bottom-0 z-10 px-8 pb-28 sm:px-12 sm:pb-32 lg:px-16 lg:pb-32 xl:px-24">
                            <div className="max-w-[650px]">

                                <div
                                    key={`eyebrow - ${activeSlide} `}
                                    className="animate-[nexoraFade_.6s_ease-out] text-[11px] font-medium tracking-[0.16em] text-white/70 sm:text-xs"
                                >
                                    {currentSlide.eyebrow}
                                </div>

                                <h2
                                    key={`heading - ${activeSlide} `}
                                    className="mt-4 animate-[nexoraFade_.7s_ease-out] text-[40px] font-bold leading-[1.02] tracking-[-0.045em] text-white sm:text-[50px] lg:text-[54px] xl:text-[64px]"
                                >
                                    {currentSlide.title}

                                    <span className="block bg-gradient-to-r from-[#4772FF] via-[#6366F1] to-[#A855F7] bg-clip-text text-transparent">
                                        {currentSlide.highlight}
                                    </span>
                                </h2>

                                <p
                                    key={`description - ${activeSlide} `}
                                    className="mt-5 max-w-[600px] animate-[nexoraFade_.8s_ease-out] text-sm leading-6 text-white/75 sm:text-[15px] sm:leading-7"
                                >
                                    {currentSlide.description}
                                </p>

                                {/* Carousel controls */}
                                <div className="mt-8 flex items-center gap-7">
                                    <div className="flex items-center gap-3">
                                        {slides.map((slide, index) => (
                                            <button
                                                key={slide.title}
                                                type="button"
                                                aria-label={`Go to slide ${index + 1
                                                    } `}
                                                onClick={() =>
                                                    setActiveSlide(index)
                                                }
                                                className={`h - 2 rounded - full transition - all duration - 500 ${index === activeSlide
                                                    ? 'w-8 bg-[#5865F2]'
                                                    : 'w-2 bg-white/35 hover:bg-white/60'
                                                    } `}
                                            />
                                        ))}
                                    </div>

                                    <span className="text-xs font-medium text-white/70">
                                        {String(activeSlide + 1).padStart(
                                            2,
                                            '0',
                                        )}{' '}
                                        /{' '}
                                        {String(slides.length).padStart(
                                            2,
                                            '0',
                                        )}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* =================================================
                            FEATURES
                        ================================================== */}

                        <div className="absolute bottom-7 left-8 right-8 z-20 hidden border-t border-white/15 pt-5 md:block lg:left-16 lg:right-16 xl:left-24 xl:right-20">
                            <div className="grid grid-cols-4 gap-4">
                                <Feature
                                    icon={<Zap />}
                                    title="Real-time"
                                    subtitle="Collaboration"
                                />

                                <Feature
                                    icon={<Users />}
                                    title="Build with"
                                    subtitle="Your Team"
                                />

                                <Feature
                                    icon={<Code2 />}
                                    title="Learn"
                                    subtitle="and Grow"
                                />

                                <Feature
                                    icon={<ShieldCheck />}
                                    title="Enterprise"
                                    subtitle="Ready"
                                />
                            </div>
                        </div>
                    </section>

                    {/* =====================================================
                        RIGHT — 30% REGISTER
                    ====================================================== */}

                    <section className="relative order-1 flex min-h-screen w-full flex-col overflow-hidden bg-white lg:order-2 lg:w-[30%]">

                        {/* Decorative circles */}
                        <div className="pointer-events-none absolute right-[-150px] top-[-100px] h-[500px] w-[500px] rounded-full border border-[#E9EBF5] opacity-60" />

                        <div className="pointer-events-none absolute right-[-220px] top-[40px] h-[620px] w-[620px] rounded-full border border-[#EEF0F7] opacity-60" />

                        <div className="pointer-events-none absolute bottom-[-200px] left-[-180px] h-[450px] w-[450px] rounded-full bg-[#5365FF]/[0.035] blur-3xl" />

                        {/* =================================================
                            MOBILE LOGO
                        ================================================== */}

                        <div className="relative z-10 flex items-center justify-between px-6 py-6 sm:px-10 lg:hidden">
                            <Link
                                href="/"
                                className="flex items-center gap-3"
                            >
                                <div>
                                    <a
                                        href="/"
                                        className="flex items-center gap-3"
                                    >
                                        <img
                                            src="/assets/img/logo-2.png"
                                            alt="NEXORA"
                                            className="h-15 w-auto object-contain"
                                        />
                                    </a>
                                </div>
                            </Link>
                        </div>

                        {/* =================================================
                            REGISTER CONTENT
                        ================================================== */}

                        <div className="relative z-10 flex flex-1 items-center justify-center px-6 py-8 sm:px-10 lg:px-8 xl:px-12">
                            <div className="w-full max-w-[430px]">

                                {/* Heading */}
                                <div className="mb-7">
                                    <div className="mb-3 flex items-center gap-2 text-sm font-medium text-[#8A91A5]">
                                        <Sparkles className="h-4 w-4 text-[#5865F2]" />
                                        Join NEXORA
                                    </div>

                                    <h1 className="text-[32px] font-bold tracking-[-0.045em] text-[#10142D] sm:text-[38px]">
                                        Create Account
                                    </h1>

                                    <p className="mt-2 text-sm leading-6 text-[#8B93A7] sm:text-[15px]">
                                        Create your account and start building
                                        with your engineering team.
                                    </p>
                                </div>

                                {/* =================================================
                                    REGISTER FORM
                                ================================================== */}

                                <form
                                    onSubmit={submit}
                                    className="space-y-4"
                                >

                                    {/* Name */}
                                    <div>
                                        <Label
                                            htmlFor="name"
                                            className="sr-only"
                                        >
                                            Full name
                                        </Label>

                                        <div className="relative">
                                            <Users className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#9AA2B5]" />

                                            <Input
                                                id="name"
                                                type="text"
                                                required
                                                autoFocus
                                                tabIndex={1}
                                                autoComplete="name"
                                                value={data.name}
                                                onChange={(event) =>
                                                    setData(
                                                        'name',
                                                        event.target.value,
                                                    )
                                                }
                                                disabled={processing}
                                                placeholder="Full name"
                                                className="h-[58px] rounded-[15px] border-[#DDE1EC] bg-white pl-14 pr-5 text-[15px] text-[#20243A] shadow-none placeholder:text-[#A4ABBD] focus-visible:border-[#5865F2] focus-visible:ring-2 focus-visible:ring-[#5865F2]/10"
                                            />
                                        </div>

                                        <InputError
                                            message={errors.name}
                                            className="mt-2"
                                        />
                                    </div>

                                    {/* Email */}
                                    <div>
                                        <Label
                                            htmlFor="email"
                                            className="sr-only"
                                        >
                                            Email address
                                        </Label>

                                        <div className="relative">
                                            <Mail className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#9AA2B5]" />

                                            <Input
                                                id="email"
                                                type="email"
                                                required
                                                tabIndex={2}
                                                autoComplete="email"
                                                value={data.email}
                                                onChange={(event) =>
                                                    setData(
                                                        'email',
                                                        event.target.value,
                                                    )
                                                }
                                                disabled={processing}
                                                placeholder="you@example.com"
                                                className="h-[58px] rounded-[15px] border-[#DDE1EC] bg-white pl-14 pr-5 text-[15px] text-[#20243A] shadow-none placeholder:text-[#A4ABBD] focus-visible:border-[#5865F2] focus-visible:ring-2 focus-visible:ring-[#5865F2]/10"
                                            />
                                        </div>

                                        <InputError
                                            message={errors.email}
                                            className="mt-2"
                                        />
                                    </div>

                                    {/* Password */}
                                    <div>
                                        <Label
                                            htmlFor="password"
                                            className="sr-only"
                                        >
                                            Password
                                        </Label>

                                        <div className="relative">
                                            <LockKeyhole className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#9AA2B5]" />

                                            <Input
                                                id="password"
                                                type={
                                                    showPassword
                                                        ? 'text'
                                                        : 'password'
                                                }
                                                required
                                                tabIndex={3}
                                                autoComplete="new-password"
                                                value={data.password}
                                                onChange={(event) =>
                                                    setData(
                                                        'password',
                                                        event.target.value,
                                                    )
                                                }
                                                disabled={processing}
                                                placeholder="Create a password"
                                                className="h-[58px] rounded-[15px] border-[#DDE1EC] bg-white pl-14 pr-14 text-[15px] text-[#20243A] shadow-none placeholder:text-[#A4ABBD] focus-visible:border-[#5865F2] focus-visible:ring-2 focus-visible:ring-[#5865F2]/10"
                                            />

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setShowPassword(
                                                        (current) => !current,
                                                    )
                                                }
                                                aria-label={
                                                    showPassword
                                                        ? 'Hide password'
                                                        : 'Show password'
                                                }
                                                className="absolute right-5 top-1/2 -translate-y-1/2 text-[#9AA2B5] transition hover:text-[#5865F2]"
                                            >
                                                {showPassword ? (
                                                    <EyeOff className="h-5 w-5" />
                                                ) : (
                                                    <Eye className="h-5 w-5" />
                                                )}
                                            </button>
                                        </div>

                                        <InputError
                                            message={errors.password}
                                            className="mt-2"
                                        />
                                    </div>

                                    {/* Confirm Password */}
                                    <div>
                                        <Label
                                            htmlFor="password_confirmation"
                                            className="sr-only"
                                        >
                                            Confirm password
                                        </Label>

                                        <div className="relative">
                                            <LockKeyhole className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#9AA2B5]" />

                                            <Input
                                                id="password_confirmation"
                                                type={
                                                    showPasswordConfirmation
                                                        ? 'text'
                                                        : 'password'
                                                }
                                                required
                                                tabIndex={4}
                                                autoComplete="new-password"
                                                value={
                                                    data.password_confirmation
                                                }
                                                onChange={(event) =>
                                                    setData(
                                                        'password_confirmation',
                                                        event.target.value,
                                                    )
                                                }
                                                disabled={processing}
                                                placeholder="Confirm your password"
                                                className="h-[58px] rounded-[15px] border-[#DDE1EC] bg-white pl-14 pr-14 text-[15px] text-[#20243A] shadow-none placeholder:text-[#A4ABBD] focus-visible:border-[#5865F2] focus-visible:ring-2 focus-visible:ring-[#5865F2]/10"
                                            />

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setShowPasswordConfirmation(
                                                        (current) => !current,
                                                    )
                                                }
                                                aria-label={
                                                    showPasswordConfirmation
                                                        ? 'Hide password confirmation'
                                                        : 'Show password confirmation'
                                                }
                                                className="absolute right-5 top-1/2 -translate-y-1/2 text-[#9AA2B5] transition hover:text-[#5865F2]"
                                            >
                                                {showPasswordConfirmation ? (
                                                    <EyeOff className="h-5 w-5" />
                                                ) : (
                                                    <Eye className="h-5 w-5" />
                                                )}
                                            </button>
                                        </div>

                                        <InputError
                                            message={
                                                errors.password_confirmation
                                            }
                                            className="mt-2"
                                        />
                                    </div>

                                    {/* Terms */}
                                    <div className="flex items-start gap-2 pt-1">
                                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#5865F2]" />

                                        <p className="text-[11px] leading-5 text-[#8A91A5]">
                                            By creating an account, you agree to
                                            our terms and acknowledge our
                                            privacy policy.
                                        </p>
                                    </div>

                                    {/* Register button */}
                                    <Button
                                        type="submit"
                                        tabIndex={5}
                                        disabled={processing}
                                        className="h-[59px] w-full rounded-[15px] bg-gradient-to-r from-[#4169FF] to-[#7C3AED] text-[15px] font-semibold text-white shadow-[0_12px_28px_rgba(78,88,240,0.25)] transition hover:from-[#355BEE] hover:to-[#7132DE] hover:shadow-[0_15px_35px_rgba(78,88,240,0.32)]"
                                    >
                                        {processing ? (
                                            <>
                                                <LoaderCircle className="h-5 w-5 animate-spin" />
                                                Creating account...
                                            </>
                                        ) : (
                                            <>
                                                Create your Account
                                                <ArrowRight className="h-5 w-5" />
                                            </>
                                        )}
                                    </Button>
                                </form>

                                {/* Login */}
                                <p className="mt-5 text-center text-sm text-[#8A91A5]">
                                    Already have an account?{' '}
                                    <TextLink
                                        href={route('login')}
                                        className="font-semibold text-[#5865F2] hover:text-[#4552D6]"
                                    >
                                        Log in
                                    </TextLink>
                                </p>

                                {/* Security */}
                                <div className="mt-5 flex items-center justify-center gap-2 text-[10px] text-[#A1A7B6]">
                                    <ShieldCheck className="h-3.5 w-3.5" />
                                    Secure encrypted authentication
                                </div>
                            </div>
                        </div>

                        {/* Copyright */}
                        <div className="relative z-10 hidden px-8 pb-5 text-center lg:block">
                            <span className="text-[10px] text-[#A6ACBA]">
                                © {new Date().getFullYear()} NEXORA. All rights
                                reserved.
                            </span>
                        </div>
                    </section>
                </div>
            </main>

            <style>{`
            @keyframes nexoraFade {
                                from {
                    opacity: 0;
                    transform: translateY(15px);
                }

                                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            `}</style>
        </>
    );
}

/*
|--------------------------------------------------------------------------
| Feature item
|--------------------------------------------------------------------------
*/

function Feature({
    icon,
    title,
    subtitle,
}: {
    icon: React.ReactNode;
    title: string;
    subtitle: string;
}) {
    return (
        <div className="flex items-center gap-3 border-r border-white/10 last:border-r-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center text-[#7384FF]">
                <div className="h-5 w-5">{icon}</div>
            </div>

            <div>
                <div className="text-xs font-semibold text-white">
                    {title}
                </div>

                <div className="mt-0.5 text-xs text-white/65">
                    {subtitle}
                </div>
            </div>
        </div>
    );
}

/*
|--------------------------------------------------------------------------
| Social button
|--------------------------------------------------------------------------
*/

function SocialButton({
    children,
    ariaLabel,
}: {
    children: React.ReactNode;
    ariaLabel: string;
}) {
    return (
        <button
            type="button"
            aria-label={ariaLabel}
            className="flex h-[54px] items-center justify-center rounded-[14px] border border-[#E3E6EE] bg-white shadow-[0_4px_14px_rgba(16,18,27,0.04)] transition hover:-translate-y-0.5 hover:border-[#CDD2E0] hover:shadow-[0_8px_20px_rgba(16,18,27,0.08)]"
        >
            {children}
        </button>
    );
}
