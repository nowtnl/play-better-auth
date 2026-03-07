import { signInAction } from "@/app/actions/auth";
import Link from "next/link";

const SignUpPage = () => {
  return (
    <div className="h-screen flex flex-col items-center justify-center">
      <h1>Sign In</h1>
      <form action={signInAction}>
        <input type="email" name="email" placeholder="Email" required />
        <input
          type="password"
          name="password"
          placeholder="Password"
          required
        />
        <button type="submit">Sign In</button>
      </form>
      <Link href="/sign-up">
        <button>Sign Up</button>
      </Link>
    </div>
  );
};
export default SignUpPage;
