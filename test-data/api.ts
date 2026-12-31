// Data API Restful Booker (server demo publik). Kredensial demo bawaan server, tetap bisa diganti lewat env (guardrail #8).
export const apiAuth = {
  username: process.env.API_USER || 'admin',
  password: process.env.API_PASSWORD || 'password123',
};

export const bookingBody = {
  firstname: 'Uno',
  lastname: 'QA',
  totalprice: 100,
  depositpaid: true,
  bookingdates: { checkin: '2027-01-17', checkout: '2027-01-18' },
  additionalneeds: 'Breakfast',
};
