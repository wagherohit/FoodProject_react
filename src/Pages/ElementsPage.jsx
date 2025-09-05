import React, { useEffect } from 'react'
import AOS from 'aos';
import "aos/dist/aos.css";

const ElementsPage = ({ title, paragraphs, buttonSets, alignedSections, definitions, tableData, galleryImages,
  headings, unorderedList, orderedList, formFields, switches, selectOptions, checkboxes, radios,
    }) => {

    
 useEffect(() => {
        AOS.init({
          duration: 1000, // animation duration
          once: true,     // whether animation should happen only once
        });
      }, []);
  return (
    <div>
        <div>
      {/* Top Section */}
      <section className="about-full d-flex align-items-center bg-dark py-5">
        <div className="container">
          <div className="row">
            <div className="col-md-6 text-light" data-aos="fade-right">
              <h1 className="fw-bold display-3">Elements</h1>
            </div>
          </div>
        </div>
      </section>

      {/* Text Sample Section */}
      <div className="container my-5" data-aos="fade-right">
        <h4 className="mb-4">{title}</h4>
        {paragraphs.map((para, index) => (
          <p
            key={index}
            className="text-secondary"
            dangerouslySetInnerHTML={{ __html: para }}
          />
        ))}
      </div>

      {/* Sample Buttons Section */}
      <div className="container my-5" data-aos="fade-right">
        <h3 className="mb-4">Sample Buttons</h3>
        {buttonSets.map((set, index) => (
          <div key={index} className="my-4">
            <h5 className="mb-3">{set.title}</h5>
            <div className="d-flex flex-wrap gap-2">
              {set.buttons.map((btn, idx) => (
                <button
                  key={idx}
                  className={`btn ${
                    btn.outline
                      ? "btn-outline-" + btn.variant
                      : "btn-" + btn.variant
                  } ${btn.rounded ? "rounded-pill" : ""}`}
                  disabled={btn.disabled}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
      {/* Left / Right Aligned Sections */}
      {alignedSections.map((section, index) => (
        <div key={index} className="container my-5" data-aos="fade-right">
          <h4
            className={`mb-4 ${
              section.alignment === "right" ? "text-end" : "text-start"
            }`}
          >
            {section.title}
          </h4>
          <div className="row align-items-center">
            {section.alignment === "left" && (
              <div className="col-md-4">
                <img
                  src={section.image}
                  alt={section.title}
                  className="img-fluid rounded"
                />
              </div>
            )}
 
            {/* Center aligned text */}
            <div className="col-md-8">
              <p className="text-secondary text-center">{section.content}</p>
            </div>

            {section.alignment === "right" && (
              <div className="col-md-4">
                <img
                  src={section.image}
                  alt={section.title}
                  className="img-fluid rounded"
                />
              </div>
            )}
          </div>
        </div>
      ))}

      {/* Definitions Section */}
      <div className="container my-5" data-aos="fade-right">
        <h3 className="mb-4">Definition</h3>
        <div className="row">
          {definitions.map((def, index) => (
            <div key={index} className="col-md-4 mb-4">
              <h5 className="fw-bold">{def.title}</h5>
              <p className="text-secondary">{def.content}</p>
            </div>
          ))}
        </div>
        <hr />
      </div>
      {/* Table Section */}
      <div className="container my-5" data-aos="fade-right">
        <h3 className="mb-4">Table</h3>
        <div className="table-responsive">
          <table className="table align-middle">
            <thead className="table-light">
              <tr>
                <th scope="col">#</th>
                <th scope="col">Countries</th>
                <th scope="col">Visits</th>
                <th scope="col">Percentages</th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((row, index) => (
                <tr key={index}>
                  <td>{String(index + 1).padStart(2, "0")}</td>
                  <td className="d-flex align-items-center gap-2">
                    <img
                      src={row.flag}
                      alt={row.country}
                      width="32"
                      height="20"
                      className="rounded border"
                    />
                    {row.country}
                  </td>
                  <td>{row.visits.toLocaleString()}</td>
                  <td style={{ width: "40%" }}>
                    <div className="progress" style={{ height: "6px" }}>
                      <div
                        className="progress-bar"
                        role="progressbar"
                        style={{
                          width: `${row.percentage}%`,
                          backgroundColor: row.color,
                        }}
                        aria-valuenow={row.percentage}
                        aria-valuemin="0"
                        aria-valuemax="100"
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

        {/* Image Gallery Section */}
        <div className="container my-5 " data-aos="fade-right">
        <h3 className="mb-4">Image Gallery</h3>
        <div className="row g-3">
          {galleryImages.map((img, index) => (
            <div key={index} className="col-12 col-sm-6 col-md-4">
              <div className="card border-0 shadow-sm">
                <img
                  src={img}
                  alt={`gallery-${index}`}
                  className="img-fluid rounded"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="container my-5" data-aos="fade-right">
      <div className="row">
        {/* Column 1: Headings */}
        <div className="col-md-4">
          {headings.map((h, index) => {
            const Tag = `h${h.level}`;
            return <Tag key={index}>{h.text}</Tag>;
          })}
        </div>
        {/* Column 2: Unordered List */}
        <div className="col-md-4">
          <h4>Unordered List</h4>
          <ul>
            {unorderedList.map((item, i) => (
              <li key={i}>
                {item.text}
                {item.children && (
                  <ul>
                    {item.children.map((child, j) => (
                      <li key={j}>
                        {child.text}
                        {child.children && (
                          <ul>
                            {child.children.map((sub, k) => (
                              <li key={k}>{sub.text}</li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Ordered List */}
        <div className="col-md-4">
          <h4>Ordered List</h4>
          <ol>
            {orderedList.map((item, i) => (
              <li key={i}>
                {item.text}
                {item.children && (
                  <ol type="a">
                    {item.children.map((child, j) => (
                      <li key={j}>
                        {child.text}
                        {child.children && (
                          <ol type="i">
                            {child.children.map((sub, k) => (
                              <li key={k}>{sub.text}</li>
                            ))}
                          </ol>
                        )}
                      </li>
                    ))}
                  </ol>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>

    <div className="container my-5" data-aos="fade-right">
      <div className="row">
        {/* Form Section */}
        <div className="col-md-6">
          <h4 className="mb-4">Form Element</h4>
          {formFields.map((field, index) => (
            <div className="mb-3" key={index}>
              <input
                type={field.type}
                placeholder={field.placeholder}
                className="form-control p-3"
              />
            </div>
          ))}
        </div>

        {/* Right Section */}
        <div className="col-md-6">
          {/* Switches */}
          <h4 className="mb-3">Switches</h4>
          {switches.map((sw, index) => (
            <div className="form-check form-switch mb-2" key={index}>
              <input type="checkbox" className="form-check-input" />
              <label className="form-check-label">{sw}</label>
            </div>
          ))}

          {/* Selectbox */}
          <h4 className="mt-4 mb-3">Selectboxes</h4>
          <select className="form-select mb-3">
            {selectOptions.map((opt, index) => (
              <option key={index} value={opt}>
                {opt}
              </option>
            ))}
          </select>

          {/* Checkboxes */}
          <h4 className="mt-4 mb-3">Checkboxes</h4>
          {checkboxes.map((cb, index) => (
            <div className="form-check mb-2" key={index}>
              <input type="checkbox" className="form-check-input" />
              <label className="form-check-label">{cb}</label>
            </div>
          ))}

          {/* radios */}
          <h4 className="mt-4 mb-3">Radios</h4>
          {radios.map((rd, index) => (
            <div className="form-check mb-2" key={index}>
              <input type="radio" className="form-check-input" />
              <label className="form-check-label">{rd}</label>
            </div>
          ))}
        </div>
      </div>
    </div>

      
      
    </div>
  )
}

export default ElementsPage
