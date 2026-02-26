import React from 'react';
import faq from '../faq.json';

const FAQ = () => {
  return (
    <div style={{ padding: '20px' }}>
      {faq.map((item) => (
        <div key={item.id} id={`f-${item.id}`} style={{ marginBottom: '20px' }}>
          <h6>
            <span className="title">{item.q}</span>
            <a className="link" href={`#f-${item.id}`} style={{ fontSize: '1rem', marginLeft: '10px' }}>
              #
            </a>
          </h6>
          <span
            dangerouslySetInnerHTML={{
              __html: item.a.replace(/https?:\/\/[^ ]+/g, (substr) => {
                return `<a class="link" href="${substr}">${substr}</a>`;
              }),
            }}
          />
        </div>
      ))}
    </div>
  );
};

export default FAQ;
