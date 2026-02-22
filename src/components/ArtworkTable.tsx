import { useEffect, useMemo, useState } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";

import type { Artwork } from "../types/artwork";
import { fetchArtworks } from "../api/artworksApi";

export default function ArtworkTable() {
  const [data, setData] = useState<Artwork[]>([]);
  const [totalRecords, setTotalRecords] = useState(0);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);

  // Persistent selection
  const [selectedIds, setSelectedIds] =
    useState<Set<number>>(new Set());

  const rowsPerPage = 12;

  /* ================= Fetch Data ================= */

  useEffect(() => {
    const load = async () => {
      setLoading(true);

      try {
        const res = await fetchArtworks(
          page + 1,
          rowsPerPage
        );

        setData(res.data);
        setTotalRecords(res.pagination.total);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [page]);

  /* ================= Selected Rows ================= */

  const selectedRows = useMemo(
    () => data.filter((d) => selectedIds.has(d.id)),
    [data, selectedIds]
  );

  /* ================= Selection Change ================= */

  const onSelectionChange = (e: any) => {
    const newRows = e.value as Artwork[];

    const currentPageIds = new Set(
      data.map((d) => d.id)
    );

    const updated = new Set(selectedIds);

    // Remove current page ids
    currentPageIds.forEach((id) =>
      updated.delete(id)
    );

    // Add new ones
    newRows.forEach((row) =>
      updated.add(row.id)
    );

    setSelectedIds(updated);
  };

  /* ================= Custom Select ================= */

  /* ================= UI ================= */

  return (
    <div>
      <div>
        <h2>Total Selected Rows: {selectedIds.size}</h2>
      </div>

      {/* Table */}
      <DataTable
        value={data}
        lazy
        paginator
        rows={rowsPerPage}
        totalRecords={totalRecords}
        loading={loading}
        first={page * rowsPerPage}
        onPage={(e) =>
          setPage(e.page ?? 0)
        }
        selection={selectedRows}
        onSelectionChange={
          onSelectionChange
        }
        selectionMode="multiple"
        dataKey="id"
        paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport"
        currentPageReportTemplate="Showing {first} to {last} of {totalRecords} entries"
      >
        <Column
          selectionMode="multiple"
          headerStyle={{ width: "3rem" }}
        />
        <Column
          field="title"
          header="Title"
        />
        <Column
          field="place_of_origin"
          header="Place of Origin"
        />
        <Column
          field="artist_display"
          header="Artist"
        />
        <Column
          field="inscriptions"
          header="Inscriptions"
        />
        <Column
          field="date_start"
          header="Start Date"
        />
        <Column
          field="date_end"
          header="End Date"
        />
      </DataTable>
    </div>
  );
}