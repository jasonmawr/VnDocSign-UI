import React, { Fragment, Suspense, lazy } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "../../utils/ProtectedRoute";

// Dashboards
const Dashboards = lazy(() => import("../../DemoPages/Dashboards"));

// Applications
const Applications = lazy(() => import("../../DemoPages/Applications"));

// User Pages (login/register/forgot...)
const UserPages = lazy(() => import("../../DemoPages/UserPages"));

// Components
const Components = lazy(() => import("../../DemoPages/Components"));

// Elements
const Elements = lazy(() => import("../../DemoPages/Elements"));

// Charts
const Charts = lazy(() => import("../../DemoPages/Charts"));

// Forms
const Forms = lazy(() => import("../../DemoPages/Forms"));

// Tables
const Tables = lazy(() => import("../../DemoPages/Tables"));

// Widgets
const Widgets = lazy(() => import("../../DemoPages/Widgets"));

const Fallback = (
  <div className="loader-container">
    <div className="loader-container-inner">
      <h6>Loading…</h6>
    </div>
  </div>
);

const AppMain = () => {
  return (
    <Fragment>
      <Suspense fallback={Fallback}>
        <Routes>
          {/* Redirect mặc định */}
          <Route path="/" element={<Navigate to="/dashboards/crm" replace />} />

          {/* User Pages (KHÔNG cần token) */}
          <Route
            path="/user-pages/*"
            element={
              <Suspense fallback={Fallback}>
                <UserPages />
              </Suspense>
            }
          />

          {/* Dashboards (yêu cầu token) */}
          <Route
            path="/dashboards/*"
            element={
              <ProtectedRoute
                element={
                  <Suspense fallback={Fallback}>
                    <Dashboards />
                  </Suspense>
                }
              />
            }
          />

          {/* Applications (yêu cầu token) */}
          <Route
            path="/apps/*"
            element={
              <ProtectedRoute
                element={
                  <Suspense fallback={Fallback}>
                    <Applications />
                  </Suspense>
                }
              />
            }
          />

          {/* Components */}
          <Route
            path="/components/*"
            element={
              <Suspense fallback={Fallback}>
                <Components />
              </Suspense>
            }
          />

          {/* Elements */}
          <Route
            path="/elements/*"
            element={
              <Suspense fallback={Fallback}>
                <Elements />
              </Suspense>
            }
          />

          {/* Charts */}
          <Route
            path="/charts/*"
            element={
              <Suspense fallback={Fallback}>
                <Charts />
              </Suspense>
            }
          />

          {/* Forms */}
          <Route
            path="/forms/*"
            element={
              <Suspense fallback={Fallback}>
                <Forms />
              </Suspense>
            }
          />

          {/* Tables */}
          <Route
            path="/tables/*"
            element={
              <Suspense fallback={Fallback}>
                <Tables />
              </Suspense>
            }
          />

          {/* Widgets */}
          <Route
            path="/widgets/*"
            element={
              <Suspense fallback={Fallback}>
                <Widgets />
              </Suspense>
            }
          />
        </Routes>
      </Suspense>
    </Fragment>
  );
};

export default AppMain;
