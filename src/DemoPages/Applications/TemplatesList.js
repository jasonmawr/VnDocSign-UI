import React, { useEffect, useState } from "react";
import { Card, CardBody, CardTitle, Table, Spinner, Alert } from "reactstrap";
import { getTemplates } from "../../api/templates";

const TemplatesList = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    let isMounted = true;
    (async () => {
      try {
        const data = await getTemplates();
        if (isMounted) setItems(Array.isArray(data) ? data : data?.items ?? []);
      } catch (e) {
        setErr(e?.response?.data?.message || e.message || "Load templates failed");
      } finally {
        if (isMounted) setLoading(false);
      }
    })();
    return () => { isMounted = false; };
  }, []);

  return (
    <Card className="mb-3">
      <CardBody>
        <CardTitle tag="h5">Templates</CardTitle>

        {loading && (
          <div className="d-flex align-items-center">
            <Spinner size="sm" className="me-2" /> Loading…
          </div>
        )}

        {err && <Alert color="danger" className="mt-2">{err}</Alert>}

        {!loading && !err && (
          <Table responsive bordered hover className="mt-2">
            <thead>
              <tr>
                <th>#</th>
                <th>Code</th>
                <th>Name</th>
                <th>Version</th>
                <th>Active</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center text-muted">
                    No templates.
                  </td>
                </tr>
              ) : (
                items.map((t, i) => (
                  <tr key={t.id || i}>
                    <td>{i + 1}</td>
                    <td>{t.code || t.templateCode || "-"}</td>
                    <td>{t.name || t.templateName || "-"}</td>
                    <td>{t.version ?? t.latestVersion ?? "-"}</td>
                    <td>{String(t.isActive ?? t.active ?? false)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        )}
      </CardBody>
    </Card>
  );
};

export default TemplatesList;
