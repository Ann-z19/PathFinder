import { useRef } from "react";
import "./DataSources.css";

// "Data sources" in the footer. Opens a modal with the O*NET credits.
function DataSources() {
  const dialogRef = useRef(null);

  // The dark area around the box belongs to <dialog> itself,
  // so a click there has the dialog as its target.
  function handleClick(event) {
    if (event.target === dialogRef.current) {
      dialogRef.current.close();
    }
  }

  return (
    <>
      <button
        type="button"
        className="data-sources-open"
        onClick={() => dialogRef.current.showModal()}
      >
        Data sources
      </button>

      <dialog
        ref={dialogRef}
        className="data-sources"
        aria-labelledby="data-sources-title"
        onClick={handleClick}
      >
        <div className="data-sources-body">
          <h2 id="data-sources-title">Data sources</h2>

          {/* Required by the O*NET data licenses. Keep the wording as it is. */}
          <p>
            This site includes information from the{" "}
            <a href="https://www.onetcenter.org/database.html">O*NET 31.0 Database</a>{" "}
            by the U.S. Department of Labor, Employment and Training Administration
            (USDOL/ETA). Used under the{" "}
            <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>{" "}
            license. O*NET® is a trademark of USDOL/ETA. PathFinder has modified all or
            some of this information. USDOL/ETA has not approved, endorsed, or tested
            these modifications.
          </p>
          <p>
            This site incorporates information from{" "}
            <a href="https://services.onetcenter.org/">O*NET Web Services</a>{" "}
            by the U.S. Department of Labor, Employment and Training Administration
            (USDOL/ETA). O*NET® is a trademark of USDOL/ETA.
          </p>

          {/* method="dialog": submitting the form closes the dialog */}
          <form method="dialog">
            <button className="btn btn-primary">Close</button>
          </form>
        </div>
      </dialog>
    </>
  );
}

export default DataSources;
