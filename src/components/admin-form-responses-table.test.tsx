import { render, screen, waitFor } from "@testing-library/react";
import AdminFormResponsesTable from "./admin-form-responses-table";

// Mock fetch
beforeEach(() => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      ok: true,
      json: () => Promise.resolve([]),
    })
  ) as jest.Mock;
});

afterEach(() => {
  jest.resetAllMocks();
});

describe("AdminFormResponsesTable", () => {
  it("renders table headers and empty state", async () => {
    render(
      <AdminFormResponsesTable
        apiEndpoint="/api/test"
        pageTitle="Test Title"
        pageSubtitle="Test Subtitle"
        responseSubtitle="Test Response Subtitle"
        detailsRoutePrefix="/details"
      />
    );

    expect(screen.getByText("Test Title")).toBeInTheDocument();
    expect(screen.getByText("Test Subtitle")).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText(/Responses/)).toBeInTheDocument();
    });
  });

  it("renders responses if data is returned", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: () =>
        Promise.resolve([
          {
            id: "1",
            formId: "f1",
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          },
        ]),
    });

    render(
      <AdminFormResponsesTable
        apiEndpoint="/api/test"
        pageTitle="Test Title"
        pageSubtitle="Test Subtitle"
        responseSubtitle="Test Response Subtitle"
        detailsRoutePrefix="/details"
      />
    );

    await waitFor(() => {
      expect(screen.getByText(/Responses \(1\)/)).toBeInTheDocument();
    });
  });

  it("shows empty state if no responses", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve([]),
    });

    render(
      <AdminFormResponsesTable
        apiEndpoint="/api/test"
        pageTitle="Test Title"
        pageSubtitle="Test Subtitle"
        responseSubtitle="Test Response Subtitle"
        detailsRoutePrefix="/details"
      />
    );

    await waitFor(() => {
      expect(screen.getByText(/Responses \(0\)/)).toBeInTheDocument();
    });
  });

  it("handles fetch failure gracefully", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
    });

    render(
      <AdminFormResponsesTable
        apiEndpoint="/api/test"
        pageTitle="Test Title"
        pageSubtitle="Test Subtitle"
        responseSubtitle="Test Response Subtitle"
        detailsRoutePrefix="/details"
      />
    );

    await waitFor(() => {
      expect(screen.getByText(/Responses \(0\)/)).toBeInTheDocument();
    });
  });

  it("paginates responses", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: () =>
        Promise.resolve(
          Array.from({ length: 15 }, (_, i) => ({
            id: String(i),
            formId: "f1",
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          }))
        ),
    });

    render(
      <AdminFormResponsesTable
        apiEndpoint="/api/test"
        pageTitle="Test Title"
        pageSubtitle="Test Subtitle"
        responseSubtitle="Test Response Subtitle"
        detailsRoutePrefix="/details"
      />
    );

    await waitFor(() => {
      expect(screen.getByText(/Responses \(15\)/)).toBeInTheDocument();
    });
  });
});