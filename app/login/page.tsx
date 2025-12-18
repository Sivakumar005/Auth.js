import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { IconBrandGithub,IconBrandGoogle } from "@tabler/icons-react";

export default function Login() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 px-4">

            <div className="w-full max-w-md bg-slate-900/80 backdrop-blur-xl border border-slate-700 rounded-2xl shadow-2xl p-8">

                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-white tracking-tight">
                        Welcome back
                    </h1>
                    <p className="mt-2 text-sm text-slate-400">
                        Sign in to continue
                    </p>
                </div>

                <form className="space-y-5">

                    <div>
                        <Label htmlFor="email" className="text-slate-300">
                            Email Address
                        </Label>
                        <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="john@example.com"
                            className="mt-1 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 focus:border-indigo-500 focus:ring-indigo-500"
                        />
                    </div>

                    <div>
                        <Label htmlFor="password" className="text-slate-300">
                            Password
                        </Label>
                        <Input
                            id="password"
                            name="password"
                            type="password"
                            placeholder="••••••••"
                            className="mt-1 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 focus:border-indigo-500 focus:ring-indigo-500"
                        />
                    </div>

                    <div className="flex items-center justify-between text-sm">
                        <label className="flex items-center gap-2 text-slate-400">
                            <input
                                type="checkbox"
                                className="rounded border-slate-600 bg-slate-800 text-indigo-600 focus:ring-indigo-500"
                            />
                            Remember me
                        </label>

                        <span className="text-indigo-400 hover:underline cursor-pointer">
                            Forgot password?
                        </span>
                    </div>

                    <button
                        type="submit"
                        className="w-full rounded-lg bg-indigo-600 py-2.5 text-sm font-semibold text-white transition-all hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-slate-900"
                    >
                        Sign In →
                    </button>
                </form>

                <p className="mt-6 text-center text-xs text-slate-400">
                    Don’t have an account?{" "}
                    <span className="text-indigo-400 hover:underline cursor-pointer">
                        Sign up
                    </span>
                </p>

                {/* Divider */}
                <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-slate-700" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-slate-900 px-2 text-slate-400">
                            Or continue with
                        </span>
                    </div>
                </div>

                {/* OAuth Buttons */}
                <div className="grid grid-cols-2 gap-3">

                    {/* Google */}
                    <button
                        type="button"
                        className="flex items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-800 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-700 hover:border-slate-600"
                    >
                        <IconBrandGoogle size={18} className="text-red-400" />
                        Google
                    </button>

                    {/* GitHub */}
                    <button
                        type="button"
                        className="flex items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-800 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-700 hover:border-slate-600"
                    >
                        <IconBrandGithub size={18} />
                        GitHub
                    </button>
                </div>

            </div>
        </div>
    );
}
