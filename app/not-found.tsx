import { Button } from "@/components/ds/Button";

export default function NotFound() {
  return (
    <div className="wrap page">
      <div>
        <h1 className="hero__h1">Page not found</h1>
        <p className="hero__lead">The link may be outdated or the address may be incorrect.</p>
        <Button href="/">Back to home</Button>
      </div>
    </div>
  );
}
