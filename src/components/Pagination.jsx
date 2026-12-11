import React from 'react';
import ReactPaginate from 'react-paginate';

export function Pagination({ pageCount, currentPage, onPageChange }) {
  return (
    <div className="pagination-wrapper">
      <ReactPaginate
        pageCount={pageCount}
        forcePage={currentPage}
        marginPagesDisplayed={1}
        pageRangeDisplayed={2}
        onPageChange={onPageChange}
        breakLabel="..."
        nextLabel="Вперед"
        previousLabel="Назад"
        containerClassName="react-paginate"
        activeClassName="selected"
        disabledClassName="disabled"
      />
    </div>
  );
}
