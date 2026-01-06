import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function LoginUser() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!formData.email || !formData.password) {
      setError("Email dan password harus diisi");
      return;
    }

    const success = login(formData.email, formData.password, "user");
    if (success) {
      navigate("/");
    } else {
      setError("Email atau password salah. Silakan coba lagi.");
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-md w-full animate-scale-in">
        <div className="card p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-[hsl(var(--primary))] to-[hsl(var(--secondary))] rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </div>
            <h2 className="text-3xl font-bold gradient-text">Login User</h2>
            <p className="text-muted-foreground mt-2">
              Masuk ke akun Anda untuk melanjutkan
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="input-field"
                placeholder="user@example.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="input-field"
                placeholder="••••••••"
                required
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-[hsl(var(--primary))] rounded"
                />
                <span className="ml-2 text-muted-foreground">Ingat saya</span>
              </label>
              <a href="#" className="text-[hsl(var(--primary))] hover:underline">
                Lupa password?
              </a>
            </div>

            <button type="submit" className="btn-primary w-full">
              Masuk
            </button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-6 p-4 bg-muted rounded-lg">
            <p className="text-sm font-medium mb-2">Demo Login:</p>
            <p className="text-xs text-muted-foreground">
              Email: user@example.com
              <br />
              Password: password
            </p>
          </div>

          {/* Links */}
          <div className="mt-6 text-center text-sm">
            <p className="text-muted-foreground">
              Belum punya akun?{" "}
              <a href="#" className="text-[hsl(var(--primary))] font-medium hover:underline">
                Daftar sekarang
              </a>
            </p>
            <p className="text-muted-foreground mt-2">
              <Link
                to="/admin/login"
                className="text-[hsl(var(--primary))] font-medium hover:underline"
              >
                Login sebagai Admin
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginUser;
