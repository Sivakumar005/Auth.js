import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { register } from "@/action/user";

export default function Register() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 px-4">
      
      <div className="w-full max-w-md bg-slate-900/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-700 p-8">
        
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-white tracking-tight">
            Create your account
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Enter your details to get started 
          </p>
        </div>

        <form className="space-y-5" action={register}>
          
          <div>
            <Label htmlFor="firstname" className="text-slate-300">
              First Name
            </Label>
            <Input
              id="firstname"
              type="text"
              placeholder="John"
              name="firstname"
              className="mt-1 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 focus:border-indigo-500 focus:ring-indigo-500"
            />
          </div>

          <div>
            <Label htmlFor="lastname" className="text-slate-300">
              Last Name
            </Label>
            <Input
              id="lastname"
              type="text"
              placeholder="Doe"
              name="lastname"
              className="mt-1 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 focus:border-indigo-500 focus:ring-indigo-500"
            />
          </div>

          <div>
            <Label htmlFor="email" className="text-slate-300">
              Email Address
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="john@example.com"
              name="email"
              className="mt-1 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 focus:border-indigo-500 focus:ring-indigo-500"
            />
          </div>

          <div>
            <Label htmlFor="password" className="text-slate-300">
              Password
            </Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              name="password"
              className="mt-1 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 focus:border-indigo-500 focus:ring-indigo-500"
            />
          </div>

          <button
            type="submit"
            className="w-full mt-6 rounded-lg bg-indigo-600 py-2.5 text-sm font-semibold text-white transition-all hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-slate-900"
          >
            Sign Up →
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-slate-400">
          Already have an account?{" "}
          <span className="text-indigo-400 hover:underline cursor-pointer">
            Sign in
          </span>
        </p>
      </div>
    </div>
  );
}
