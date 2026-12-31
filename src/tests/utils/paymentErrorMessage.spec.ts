import { AxiosError, AxiosResponse } from 'axios';

import paymentErrorMessage from '../../utils/paymentErrorMessage';

/** an error shaped the way paidy.js rejects: a plain Error carrying the PSP response. */
const sdkError = (status: number, code: string): Error => {
  const e = new Error('tokenisation failed') as Error & { status: number; code: string };
  e.status = status;
  e.code = code;
  return e;
};

/** an error shaped the way axios rejects when the BFF forwards the PSP body. */
const bffError = (status: number, code?: string): AxiosError => {
  const e = new AxiosError('request failed');
  e.response = { status, data: code ? { code, message: 'psp message' } : {} } as AxiosResponse;
  return e;
};

describe('paymentErrorMessage', () => {
  it('tells the payer to change card when the card has expired', () => {
    expect(paymentErrorMessage(sdkError(400, 'card_expired'))).toMatch(/expired/i);
  });

  it('tells the payer to check their details on invalid_request', () => {
    expect(paymentErrorMessage(sdkError(400, 'invalid_request'))).toMatch(/card details/i);
  });

  it.each(['token_not_found', 'token_already_used', 'token_expired'])(
    'tells the payer to check their details on %s',
    (code) => {
      expect(paymentErrorMessage(bffError(400, code))).toMatch(/card details/i);
    },
  );

  it('reads the PSP code from the response body, not AxiosError.code', () => {
    const e = bffError(400, 'card_expired');
    e.code = AxiosError.ERR_BAD_REQUEST;
    expect(paymentErrorMessage(e)).toMatch(/expired/i);
  });

  it('ignores the old error field', () => {
    const e = new AxiosError('request failed');
    e.response = { status: 400, data: { error: 'card_expired' } } as AxiosResponse;
    expect(paymentErrorMessage(e)).toMatch(/could not be completed/i);
  });

  it('does not blame the card when the API key is rejected', () => {
    const message = paymentErrorMessage(sdkError(401, 'invalid_api_key'));
    expect(message).toMatch(/temporarily unavailable/i);
    expect(message).not.toMatch(/card/i);
  });

  it('does not blame the card on a server error', () => {
    const message = paymentErrorMessage(bffError(500, 'server_error'));
    expect(message).toMatch(/our side/i);
    expect(message).not.toMatch(/card/i);
  });

  it('reports a network failure when there is no response at all', () => {
    expect(paymentErrorMessage(new Error('Network Error'))).toMatch(/network/i);
  });

  it('reports a network failure for an axios error that carries no response', () => {
    // an axios transport error: isAxiosError is true but response is undefined
    expect(paymentErrorMessage(new AxiosError('Network Error'))).toMatch(/network/i);
  });

  it('falls back to a generic message for an unmapped status', () => {
    expect(paymentErrorMessage(bffError(418))).toMatch(/could not be completed/i);
  });

  it('handles a nullish error without throwing', () => {
    expect(paymentErrorMessage(undefined)).toMatch(/network/i);
  });
});
