const demos = {
  ledger: {
    endpoint: "POST /api/v1/transfers",
    headers: { "Idempotency-Key": "9f82c1a0-4b7e-4d12-9a11-7e3c901b22f4" },
    response: {
      transactionId: "TXN-2026-88412",
      status: "COMMITTED",
      lockStrategy: "UPDLOCK, ROWLOCK",
      entries: [
        { accountId: "ACC-1001", type: "DEBIT", amount: 1500.00, currency: "ZAR" },
        { accountId: "ACC-2049", type: "CREDIT", amount: 1500.00, currency: "ZAR" }
      ]
    }
  },
  exchange: {
    endpoint: "WS /hubs/orderbook -> OrderMatchedEvent",
    response: {
      symbol: "NPN.JO",
      tradeId: "TRD-992014",
      matchedQty: 250,
      executionPrice: 4125.50,
      kafkaPartition: 2,
      latencyMs: 1.8
    }
  },
  rag: {
    endpoint: "POST /api/v1/search/hybrid",
    response: {
      query: "SOX compliance retention policy",
      retrievalMode: "RRF (Vector + BM25)",
      topChunk: { documentId: "POL-FIN-04", score: 0.942, verified: true }
    }
  },
  grocery: {
    endpoint: "POST /api/orders/resident",
    response: {
      orderId: "ORD-419",
      residentRoom: "B-12",
      itemsCount: 6,
      matronApprovalStatus: "PENDING_REVIEW"
    }
  }
};

function loadDemo(key) {
  document.getElementById("output").textContent = JSON.stringify(demos[key], null, 2);
}
