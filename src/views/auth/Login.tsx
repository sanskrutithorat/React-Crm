import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Button,
  Card,
  CardBody,
  CardTitle,
  Form,
  FormGroup,
  Input,
  Label,
} from "reactstrap";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: call auth API, then navigate to dashboard
    console.log({ email, password });
  };

  return (
    <Card className="shadow-sm" style={{ width: "100%", maxWidth: 400 }}>
      <CardBody className="p-4">
        <CardTitle tag="h4" className="text-center mb-4">
          Sign in
        </CardTitle>

        <Form onSubmit={handleSubmit}>
          <FormGroup>
            <Label for="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </FormGroup>

          <FormGroup>
            <Label for="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </FormGroup>

          <Button color="primary" block className="mt-3">
            Login
          </Button>
        </Form>

        <p className="text-center text-muted small mt-3 mb-0">
          <Link to="/auth/reset-password">Forgot password?</Link>
        </p>
      </CardBody>
    </Card>
  );
};

export default Login;