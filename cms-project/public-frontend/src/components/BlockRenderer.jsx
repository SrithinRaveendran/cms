// BlockRenderer.jsx
// this component takes the blocks array from the database and renders them on the page
// basically checks the "type" of each block and shows different html for it

import React from 'react';
import 'katex/dist/katex.min.css';
import { InlineMath, BlockMath } from 'react-katex';

function BlockRenderer(props) {
  const blocks = props.blocks || [];

  // sort by order field so blocks show up in the right sequence
  const sortedBlocks = blocks.sort(function (a, b) {
    return a.order - b.order;
  });

  return (
    <div>
      {sortedBlocks.map((block, i) => {

        // header block
        if (block.type === 'header') {
          return (
            <h2 key={i} style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '10px' }}>
              {block.data.text}
            </h2>
          );
        }

        // normal paragraph text
        else if (block.type === 'paragraph') {
          return (
            <p key={i} style={{ marginBottom: '15px', lineHeight: '1.6' }}>
              {block.data.text}
            </p>
          );
        }

        // bullet list
        else if (block.type === 'list') {
          return (
            <ul key={i} style={{ marginBottom: '15px', paddingLeft: '20px' }}>
              {block.data.items.map(function (item, index) {
                return <li key={index}>{item}</li>;
              })}
            </ul>
          );
        }

        // math equation using katex
        else if (block.type === 'equation') {
          if (block.data.displayMode) {
            return (
              <div key={i} className="my-4">
                <BlockMath math={block.data.equation} />
              </div>
            );
          } else {
            return (
              <p key={i}>
                <InlineMath math={block.data.equation} />
              </p>
            );
          }
        }

        // table block
        else if (block.type === 'table') {
          const headers = block.data.headers;
          const rows = block.data.rows;
          return (
            <table key={i} border="1" cellPadding="8" style={{ borderCollapse: 'collapse', marginBottom: '20px' }}>
              <thead>
                <tr>
                  {headers.map(function (h, idx) {
                    return <th key={idx}>{h}</th>;
                  })}
                </tr>
              </thead>
              <tbody>
                {rows.map(function (row, rIdx) {
                  return (
                    <tr key={rIdx}>
                      {row.map(function (cell, cIdx) {
                        return <td key={cIdx}>{cell}</td>;
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          );
        }

        // fallback if block type is something we dont know
        else {
          return (
            <div key={i} style={{ background: '#fff3cd', padding: '5px', fontSize: '12px' }}>
              unknown block type: {block.type}
            </div>
          );
        }
      })}
    </div>
  );
}

export default BlockRenderer;
