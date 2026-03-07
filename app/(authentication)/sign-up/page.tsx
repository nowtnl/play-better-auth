import { signUpAction } from "@/app/actions/auth";

const SignUpPage = () => {
  return (
    <div className="h-screen flex flex-col items-center justify-center">
      <h1>Sign Up</h1>
      <form action={signUpAction}>
        <input type="text" name="name" placeholder="Name" required />
        <input type="email" name="email" placeholder="Email" required />
        <input
          type="password"
          name="password"
          placeholder="Password"
          required
        />
        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
};
export default SignUpPage;
