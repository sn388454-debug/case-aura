import { FormEvent, useState } from 'react';
import { LogOut, Package, User } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/format';

export function AuthPage() {
  const { user, loginUser, registerUser, logoutUser, orders, wishlist, navigate } = useStore();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [error, setError] = useState('');

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  const [regForm, setRegForm] = useState({
    name: '',
    email: '',
    phone: '',
    city: 'Hyderabad',
    pinCode: '500030',
    password: '',
  });

  if (user) {
    return (
      <div className="max-w-4xl mx-auto px-4 md:px-8 py-12 md:py-20 animate-fade-in">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E8DED0]">
          <div>
            <p className="text-xs tracking-[0.12em] uppercase text-[#8B735B] mb-2">
              Member Preview
            </p>
            <h1 className="font-serif text-4xl text-[#292929]">Welcome, {user.name}</h1>
            <p className="text-sm text-[#6E655B] mt-1">
              {user.email}
              {user.city ? ` · ${user.city}` : ''}
            </p>
          </div>
          <button
            type="button"
            onClick={logoutUser}
            className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#D8CEBF] text-xs font-medium text-[#292929] rounded-sm hover:bg-[#EFEAE0] transition-colors self-start cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8 border-b border-[#E8DED0]">
          <div className="p-5 bg-[#FDFBF7] border border-[#E8DED0] rounded-sm">
            <User className="w-4 h-4 text-[#8B735B] mb-2" />
            <p className="text-xs text-[#6E655B]">Account Type</p>
            <p className="font-serif text-xl text-[#292929] mt-0.5">Local Browser Profile</p>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'wishlist' })}
            className="p-5 bg-[#FDFBF7] border border-[#E8DED0] rounded-sm text-left hover:border-[#8B735B] transition-colors cursor-pointer"
          >
            <p className="text-xs text-[#6E655B]">Saved Wishlist</p>
            <p className="font-serif text-2xl text-[#292929] tabular-nums mt-0.5">
              {wishlist.length} pieces
            </p>
          </button>
          <div className="p-5 bg-[#FDFBF7] border border-[#E8DED0] rounded-sm">
            <Package className="w-4 h-4 text-[#8B735B] mb-2" />
            <p className="text-xs text-[#6E655B]">Demo Orders</p>
            <p className="font-serif text-2xl text-[#292929] tabular-nums mt-0.5">
              {orders.length}
            </p>
          </div>
        </div>

        <div className="pt-8">
          <h2 className="font-serif text-2xl text-[#292929] mb-5">Recent Demo Orders</h2>
          {orders.length === 0 ? (
            <p className="text-sm text-[#6E655B]">
              No preview orders placed yet. Explore the collection to try out the checkout flow.
            </p>
          ) : (
            <div className="divide-y divide-[#E8DED0] border-t border-b border-[#E8DED0]">
              {orders.map((ord) => (
                <div key={ord.id} className="py-5 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-medium text-sm text-[#292929] tabular-nums">{ord.id}</p>
                    <p className="text-xs text-[#6E655B] mt-0.5">
                      {ord.placedAt} · {ord.items.length} item(s) · {ord.shippingAddress.city}
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-[#292929] tabular-nums">
                    {formatINR(ord.total)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    const res = loginUser(loginEmail, loginPassword);
    if (!res.ok) setError(res.message);
    else setError('');
  };

  const handleRegister = (e: FormEvent) => {
    e.preventDefault();
    const res = registerUser(
      {
        name: regForm.name,
        email: regForm.email,
        phone: regForm.phone,
        city: regForm.city,
        pinCode: regForm.pinCode,
      },
      regForm.password
    );
    if (!res.ok) setError(res.message);
    else setError('');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-14 md:py-20 animate-fade-in">
      <div className="text-center mb-8">
        <p className="text-xs tracking-[0.12em] uppercase text-[#8B735B] mb-2">
          Casa Aura Account
        </p>
        <h1 className="font-serif text-4xl text-[#292929]">
          {mode === 'login' ? 'Sign In' : 'Create Account'}
        </h1>
        <p className="text-xs text-[#6E655B] mt-2 leading-relaxed">
          Stored locally in your browser for this preview storefront.
        </p>
      </div>

      {/* Segmented switcher */}
      <div className="grid grid-cols-2 p-1 bg-[#EFEAE0] rounded-sm mb-7">
        <button
          type="button"
          onClick={() => {
            setMode('login');
            setError('');
          }}
          className={`py-2.5 text-xs font-medium rounded-sm transition-colors cursor-pointer ${
            mode === 'login' ? 'bg-[#FDFBF7] text-[#292929] shadow-xs' : 'text-[#6E655B]'
          }`}
        >
          Sign In
        </button>
        <button
          type="button"
          onClick={() => {
            setMode('register');
            setError('');
          }}
          className={`py-2.5 text-xs font-medium rounded-sm transition-colors cursor-pointer ${
            mode === 'register' ? 'bg-[#FDFBF7] text-[#292929] shadow-xs' : 'text-[#6E655B]'
          }`}
        >
          Register
        </button>
      </div>

      {mode === 'login' ? (
        <form onSubmit={handleLogin} className="space-y-4 bg-[#FDFBF7] border border-[#E8DED0] rounded-md p-6 md:p-7">
          <div>
            <label className="block text-xs text-[#4B453F] mb-1.5">Email Address</label>
            <input
              type="email"
              required
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-3.5 py-2.5 bg-[#F8F5EF] border border-[#D8CEBF] rounded-sm text-sm"
            />
          </div>
          <div>
            <label className="block text-xs text-[#4B453F] mb-1.5">Password</label>
            <input
              type="password"
              required
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full px-3.5 py-2.5 bg-[#F8F5EF] border border-[#D8CEBF] rounded-sm text-sm"
            />
          </div>
          {error && <p className="text-xs text-[#8E352B]">{error}</p>}
          <button
            type="submit"
            className="w-full py-3.5 bg-[#292929] text-[#F8F5EF] text-sm font-medium rounded-sm hover:bg-[#8B735B] transition-colors cursor-pointer"
          >
            Sign In
          </button>
        </form>
      ) : (
        <form onSubmit={handleRegister} className="space-y-4 bg-[#FDFBF7] border border-[#E8DED0] rounded-md p-6 md:p-7">
          <div>
            <label className="block text-xs text-[#4B453F] mb-1.5">Full Name</label>
            <input
              type="text"
              required
              value={regForm.name}
              onChange={(e) => setRegForm({ ...regForm, name: e.target.value })}
              placeholder="Priya Sharma"
              className="w-full px-3.5 py-2.5 bg-[#F8F5EF] border border-[#D8CEBF] rounded-sm text-sm"
            />
          </div>
          <div>
            <label className="block text-xs text-[#4B453F] mb-1.5">Email Address</label>
            <input
              type="email"
              required
              value={regForm.email}
              onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
              placeholder="you@example.com"
              className="w-full px-3.5 py-2.5 bg-[#F8F5EF] border border-[#D8CEBF] rounded-sm text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-[#4B453F] mb-1.5">City</label>
              <input
                type="text"
                value={regForm.city}
                onChange={(e) => setRegForm({ ...regForm, city: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#F8F5EF] border border-[#D8CEBF] rounded-sm text-sm"
              />
            </div>
            <div>
              <label className="block text-xs text-[#4B453F] mb-1.5">PIN Code</label>
              <input
                type="text"
                maxLength={6}
                value={regForm.pinCode}
                onChange={(e) =>
                  setRegForm({ ...regForm, pinCode: e.target.value.replace(/\D/g, '') })
                }
                className="w-full px-3.5 py-2.5 bg-[#F8F5EF] border border-[#D8CEBF] rounded-sm text-sm tabular-nums"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs text-[#4B453F] mb-1.5">Password (min 6 chars)</label>
            <input
              type="password"
              required
              minLength={6}
              value={regForm.password}
              onChange={(e) => setRegForm({ ...regForm, password: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#F8F5EF] border border-[#D8CEBF] rounded-sm text-sm"
            />
          </div>
          {error && <p className="text-xs text-[#8E352B]">{error}</p>}
          <button
            type="submit"
            className="w-full py-3.5 bg-[#292929] text-[#F8F5EF] text-sm font-medium rounded-sm hover:bg-[#8B735B] transition-colors cursor-pointer"
          >
            Create Account
          </button>
        </form>
      )}
    </div>
  );
}
