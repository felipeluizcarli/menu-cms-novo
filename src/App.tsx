
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { AdminLayout } from "@/layouts/admin-layout";
import { EmployeeLayout } from "@/layouts/employee-layout";
import { KitchenLayout } from "@/layouts/kitchen-layout";

import { LoginPage } from "@/pages/login-page";
import { ProtectedRoute } from "@/auth/protected-route";

import { CategoryPage } from "@/pages/admin/category-page";
import { ProductPage } from "@/pages/admin/product-page";
import { SpotPage } from "@/pages/admin/spot-page";
import { GuestCheckPage } from "@/pages/admin/guest-check-page";
import { OrderPage } from "@/pages/admin/order-page";

import { EmployeeSpotPage } from "@/pages/employee/spot-page";
import { EmployeeOrderPage } from "@/pages/employee/order-page";
import { EmployeeDeliveryPage } from "@/pages/employee/delivery-page";

import { KitchenOrderPage } from "@/pages/kitchen/order-page";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

        <Route path="/login" element={<LoginPage />} />

        {/* Painel Administrativo */}

        <Route element={<ProtectedRoute role="admin" />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route
              index
              element={<Navigate to="categories" replace />}
            />

            <Route path="categories" element={<CategoryPage />} />
            <Route path="products" element={<ProductPage />} />
            <Route path="spots" element={<SpotPage />} />
            <Route path="guest-checks" element={<GuestCheckPage />} />
            <Route path="orders" element={<OrderPage />} />
          </Route>
        </Route>

        {/* Painel do Funcionário */}

        <Route element={<ProtectedRoute role="employee" />}>
          <Route path="/employee" element={<EmployeeLayout />}>
            <Route
              index
              element={<Navigate to="spots" replace />}
            />

            <Route path="spots" element={<EmployeeSpotPage />} />
            <Route path="orders" element={<EmployeeOrderPage />} />
            <Route path="delivery" element={<EmployeeDeliveryPage />} />
          </Route>
        </Route>

        {/* Painel do Cozinheiro */}

        <Route element={<ProtectedRoute role="kitchen" />}>
          <Route path="/kitchen" element={<KitchenLayout />}>
            <Route
              index
              element={<Navigate to="orders" replace />}
            />

            <Route path="orders" element={<KitchenOrderPage />} />
          </Route>
        </Route>

        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
