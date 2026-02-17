import { Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from '../components/ui/AppShell';
import { RequireAuth } from '../components/guards/RequireAuth';
import { DashboardPage } from '../pages/Dashboard/DashboardPage';
import { HomePage } from '../pages/Store/HomePage';
import { ShopPage } from '../pages/Store/ShopPage';
import { ProductPage } from '../pages/Store/ProductPage';
import { CartPage } from '../pages/Store/CartPage';
import { CheckoutPage } from '../pages/Store/CheckoutPage';
import { OrderSuccessPage } from '../pages/Store/OrderSuccessPage';
import { FormsPage } from '../pages/Forms/FormsPage';
import { DataPage } from '../pages/Data/DataPage';
import { PlaygroundPage } from '../pages/Playground/PlaygroundPage';
import { PrimitivesPage } from '../pages/Primitives/PrimitivesPage';
import { AccountPage } from '../pages/Account/AccountPage';
import { AdminProductsPage } from '../pages/Admin/AdminProductsPage';
import { AdminOrdersPage } from '../pages/Admin/AdminOrdersPage';
import { ComponentsPage } from '../pages/Components/ComponentsPage';
import { AdvancedPage } from '../pages/Advanced';
import { AuthLayout } from '../pages/Auth/AuthLayout';
import { LoginPage } from '../pages/Auth/LoginPage';
import { RegisterPage } from '../pages/Auth/RegisterPage';
import { ForgotPasswordPage } from '../pages/Auth/ForgotPasswordPage';
import { ResetPasswordPage } from '../pages/Auth/ResetPasswordPage';
import { VerifyEmailPage } from '../pages/Auth/VerifyEmailPage';
import { TwoFactorPage } from '../pages/Auth/TwoFactorPage';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/auth" element={<AuthLayout />}>
        <Route index element={<Navigate to="login" replace />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="forgot-password" element={<ForgotPasswordPage />} />
        <Route path="reset-password" element={<ResetPasswordPage />} />
        <Route path="verify-email" element={<VerifyEmailPage />} />
        <Route path="2fa" element={<TwoFactorPage />} />
      </Route>

      <Route element={<AppShell />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/ecommerce" element={<HomePage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/order/success" element={<OrderSuccessPage />} />

        <Route path="/components" element={<ComponentsPage />} />
        <Route path="/forms" element={<FormsPage />} />
        <Route path="/data" element={<DataPage />} />
        <Route path="/playground" element={<PlaygroundPage />} />
        <Route path="/primitives" element={<PrimitivesPage />} />
        <Route path="/advanced" element={<AdvancedPage />} />

        <Route path="/account" element={<RequireAuth><AccountPage /></RequireAuth>} />
        <Route path="/admin/products" element={<RequireAuth><AdminProductsPage /></RequireAuth>} />
        <Route path="/admin/orders" element={<RequireAuth><AdminOrdersPage /></RequireAuth>} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
