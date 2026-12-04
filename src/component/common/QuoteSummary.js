import React from 'react'
import { formatMoney, formatDate } from 'utils/format'

// Read-only quote body: line items, totals and terms. Used by admin and customer.
const QuoteSummary = ({ quote }) => {
  const cur = quote.currency
  return (
    <>
      <div className="table-responsive">
        <table className="table align-middle mb-3">
          <thead><tr><th>Item</th><th className="text-end">Qty</th><th className="text-end">Unit price</th><th className="text-end">Amount</th></tr></thead>
          <tbody>
            {quote.items.map((i, idx) => (
              <tr key={idx}>
                <td>{i.description}{i.equipment?.model ? <small className="text-muted"> ({i.equipment.model})</small> : null}</td>
                <td className="text-end">{i.quantity}</td>
                <td className="text-end">{formatMoney(i.unitPrice, cur)}</td>
                <td className="text-end">{formatMoney(i.amount, cur)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="row">
        <div className="col-md-6 mb-3">
          <dl className="kv" style={{ gridTemplateColumns: '120px 1fr' }}>
            <dt>Valid until</dt><dd>{formatDate(quote.validUntil)}</dd>
            <dt>Delivery</dt><dd>{quote.deliveryTerms || '-'}</dd>
            <dt>Payment</dt><dd>{quote.paymentTerms || '-'}</dd>
            {quote.notes && <><dt>Notes</dt><dd style={{ whiteSpace: 'pre-wrap' }}>{quote.notes}</dd></>}
          </dl>
        </div>
        <div className="col-md-6">
          <div className="total-box">
            <div className="row-line"><span>Subtotal</span><span>{formatMoney(quote.subtotal, cur)}</span></div>
            {quote.discount > 0 && <div className="row-line"><span>Discount</span><span>-{formatMoney(quote.discount, cur)}</span></div>}
            {quote.taxPercent > 0 && <div className="row-line"><span>Tax ({quote.taxPercent}%)</span><span>{formatMoney(quote.taxAmount, cur)}</span></div>}
            {quote.shippingCost > 0 && <div className="row-line"><span>Shipping</span><span>{formatMoney(quote.shippingCost, cur)}</span></div>}
            <div className="row-line grand"><span>Total</span><span>{formatMoney(quote.total, cur)}</span></div>
          </div>
        </div>
      </div>
    </>
  )
}

export default QuoteSummary
