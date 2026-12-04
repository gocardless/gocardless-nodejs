import { Api } from '../api/api.js';
import * as Types from '../types/Types.js';

 
interface CustomerResponse extends Types.Customer, Types.APIResponse {}

 
interface CustomerListResponse extends Types.APIResponse {
  customers: Array<Types.Customer>;
  meta: Types.ListMeta;
}

interface CustomerCreateRequest {
  // The first line of the customer's address.

  address_line1?: string;

  // The second line of the customer's address.

  address_line2?: string;

  // The third line of the customer's address.

  address_line3?: string;

  // The city of the customer's address.

  city?: string;

  // Customer's company name. Required unless a `given_name` and `family_name` are
  // provided. For Canadian customers, the use of a `company_name` value will mean
  // that any mandate created from this customer will be considered to be a
  // "Business PAD" (otherwise, any mandate will be considered to be a "Personal
  // PAD").

  company_name?: string;

  // ISO 3166-1 alpha-2 code.
  // (https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements)

  country_code?: string;

  // For Danish customers only. The civic/company number (CPR or CVR) of the
  // customer. Must be supplied if the customer's bank account is denominated in
  // Danish krone (DKK).

  danish_identity_number?: string;

  // Customer's email address. Required in most cases, as this allows GoCardless
  // to send notifications to this customer.

  email?: string;

  // Customer's surname. Required unless a `company_name` is provided.

  family_name?: string;

  // Customer's first name. Required unless a `company_name` is provided.

  given_name?: string;

  // ISO 639-1 (https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) code. Used
  // as the language for notification emails sent by GoCardless if your
  // organisation does not send its own (see compliance requirements
  // (https://docs.gocardless.com/docs/api-reference/compliance-requirements)).
  // Currently only "en", "fr", "de", "pt", "es", "it", "nl", "da", "nb", "sl",
  // "sv" are supported. If this is not provided, the language will be chosen
  // based on the `country_code` (if supplied) or default to "en".

  language?: string;

  // Key-value store of custom data. Up to 3 keys are permitted, with key names up
  // to 50 characters and values up to 500 characters.

  metadata?: Types.JsonMap;

  // ITU E.123 (https://en.wikipedia.org/wiki/E.123) formatted phone number,
  // including country code.

  phone_number?: string;

  // The customer's postal code.

  postal_code?: string;

  // The customer's address region, county or department. For US customers a 2
  // letter ISO3166-2:US (https://en.wikipedia.org/wiki/ISO_3166-2:US) state code
  // is required (e.g. `CA` for California).

  region?: string;

  // For Swedish customers only. The civic/company number (personnummer,
  // samordningsnummer, or organisationsnummer) of the customer. Must be supplied
  // if the customer's bank account is denominated in Swedish krona (SEK). This
  // field cannot be changed once it has been set.

  swedish_identity_number?: string;
}

interface CustomerListRequest {
  // Boolean indicating whether the customer has any actions required.

  action_required?: `${Types.CustomerActionRequired}`;

  // Cursor pointing to the start of the desired set.

  after?: string;

  // Cursor pointing to the end of the desired set.

  before?: string;

  // The creation date of this Customer.
  created_at?: Types.CreatedAtFilter;

  // ISO 4217 (https://en.wikipedia.org/wiki/ISO_4217#Active_codes) currency code.
  // Currently "AUD", "CAD", "DKK", "EUR", "GBP", "NZD", "SEK" and "USD" are
  // supported.

  currency?: `${Types.CustomerCurrency}`;

  // Number of records to return.

  limit?: number;

  // The direction to sort in.
  // One of:
  //
  // - `asc`
  // - `desc`

  sort_direction?: `${Types.CustomerSortDirection}`;

  // Field by which to sort records.
  // One of:
  //
  // - `name`
  // - `company_name`
  // - `created_at`

  sort_field?: `${Types.CustomerSortField}`;
}

interface CustomerUpdateRequest {
  // The first line of the customer's address.

  address_line1?: string;

  // The second line of the customer's address.

  address_line2?: string;

  // The third line of the customer's address.

  address_line3?: string;

  // The city of the customer's address.

  city?: string;

  // Customer's company name. Required unless a `given_name` and `family_name` are
  // provided. For Canadian customers, the use of a `company_name` value will mean
  // that any mandate created from this customer will be considered to be a
  // "Business PAD" (otherwise, any mandate will be considered to be a "Personal
  // PAD").

  company_name?: string;

  // ISO 3166-1 alpha-2 code.
  // (https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2#Officially_assigned_code_elements)

  country_code?: string;

  // For Danish customers only. The civic/company number (CPR or CVR) of the
  // customer. Must be supplied if the customer's bank account is denominated in
  // Danish krone (DKK).

  danish_identity_number?: string;

  // Customer's email address. Required in most cases, as this allows GoCardless
  // to send notifications to this customer.

  email?: string;

  // Customer's surname. Required unless a `company_name` is provided.

  family_name?: string;

  // Customer's first name. Required unless a `company_name` is provided.

  given_name?: string;

  // ISO 639-1 (https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) code. Used
  // as the language for notification emails sent by GoCardless if your
  // organisation does not send its own (see compliance requirements
  // (https://docs.gocardless.com/docs/api-reference/compliance-requirements)).
  // Currently only "en", "fr", "de", "pt", "es", "it", "nl", "da", "nb", "sl",
  // "sv" are supported. If this is not provided, the language will be chosen
  // based on the `country_code` (if supplied) or default to "en".

  language?: string;

  // Key-value store of custom data. Up to 3 keys are permitted, with key names up
  // to 50 characters and values up to 500 characters.

  metadata?: Types.JsonMap;

  // ITU E.123 (https://en.wikipedia.org/wiki/E.123) formatted phone number,
  // including country code.

  phone_number?: string;

  // The customer's postal code.

  postal_code?: string;

  // The customer's address region, county or department. For US customers a 2
  // letter ISO3166-2:US (https://en.wikipedia.org/wiki/ISO_3166-2:US) state code
  // is required (e.g. `CA` for California).

  region?: string;

  // For Swedish customers only. The civic/company number (personnummer,
  // samordningsnummer, or organisationsnummer) of the customer. Must be supplied
  // if the customer's bank account is denominated in Swedish krona (SEK). This
  // field cannot be changed once it has been set.

  swedish_identity_number?: string;
}

interface CustomerSubmitDateOfBirthRequest {
  // Customer's date of birth, in ISO 8601 format (YYYY-MM-DD).

  date_of_birth: string;
}

export class CustomerService {
  private api: Api;

  constructor(api) {
    this.api = api;
  }

  public async create(
    requestParameters: CustomerCreateRequest,
    idempotencyKey: string = '',
    customHeaders: Types.JsonMap = {},
  ): Promise<CustomerResponse> {
    const urlParameters = [];
    const requestParams = {
      path: '/customers',
      method: 'post',
      urlParameters,
      requestParameters,
      payloadKey: 'customers',
      idempotencyKey,
      customHeaders,
      fetch: async (identity) => await this.find(identity),
    };

    const response = await this.api.request(requestParams);
    const formattedResponse: CustomerResponse = {
      ...(response.body?.['customers'] ?? response),
      __response__: response.__response__,
    };

    return formattedResponse;
  }

  public async list(
    requestParameters?: Partial<CustomerListRequest>,
    customHeaders: Types.JsonMap = {},
  ): Promise<CustomerListResponse> {
    const urlParameters = [];
    const requestParams = {
      path: '/customers',
      method: 'get',
      urlParameters,
      requestParameters,
      payloadKey: null,
      fetch: null,
      customHeaders,
    };

    const response = await this.api.request(requestParams);
    const formattedResponse: CustomerListResponse = {
      ...response.body,
      __response__: response.__response__,
    };

    return formattedResponse;
  }

  public async *all(
    requestParameters?: Partial<CustomerListRequest>,
    customHeaders: Types.JsonMap = {},
  ): AsyncGenerator<Types.Customer, void, unknown> {
    let cursor = undefined;
    do {
      let list = await this.list({ ...requestParameters, after: cursor }, customHeaders);

      for (let customer of list.customers) {
        yield customer;
      }

      cursor = list.meta.cursors.after;
    } while (cursor);
  }

  public async find(identity: string, customHeaders: Types.JsonMap = {}): Promise<CustomerResponse> {
    const urlParameters = [{ key: 'identity', value: identity }];
    const requestParams = {
      path: '/customers/:identity',
      method: 'get',
      urlParameters,

      payloadKey: null,
      fetch: null,
      customHeaders,
    };

    const response = await this.api.request(requestParams);
    const formattedResponse: CustomerResponse = {
      ...response.body['customers'],
      __response__: response.__response__,
    };

    return formattedResponse;
  }

  public async update(
    identity: string,
    requestParameters?: Partial<CustomerUpdateRequest>,
    customHeaders: Types.JsonMap = {},
  ): Promise<CustomerResponse> {
    const urlParameters = [{ key: 'identity', value: identity }];
    const requestParams = {
      path: '/customers/:identity',
      method: 'put',
      urlParameters,
      requestParameters,
      payloadKey: 'customers',
      fetch: null,
      customHeaders,
    };

    const response = await this.api.request(requestParams);
    const formattedResponse: CustomerResponse = {
      ...response.body['customers'],
      __response__: response.__response__,
    };

    return formattedResponse;
  }

  public async remove(identity: string, customHeaders: Types.JsonMap = {}): Promise<CustomerResponse> {
    const urlParameters = [{ key: 'identity', value: identity }];
    const requestParams = {
      path: '/customers/:identity',
      method: 'delete',
      urlParameters,

      payloadKey: null,
      fetch: null,
      customHeaders,
    };

    const response = await this.api.request(requestParams);
    const formattedResponse: CustomerResponse = {
      ...response.body['customers'],
      __response__: response.__response__,
    };

    return formattedResponse;
  }

  public async submitDateOfBirth(
    identity: string,
    requestParameters?: Partial<CustomerSubmitDateOfBirthRequest>,
    customHeaders: Types.JsonMap = {},
  ): Promise<CustomerResponse> {
    const urlParameters = [{ key: 'identity', value: identity }];
    const requestParams = {
      path: '/customers/:identity/date_of_birth',
      method: 'post',
      urlParameters,
      requestParameters,
      payloadKey: null,
      fetch: null,
      customHeaders,
    };

    const response = await this.api.request(requestParams);
    const formattedResponse: CustomerResponse = {
      ...response.body['customers'],
      __response__: response.__response__,
    };

    return formattedResponse;
  }
}
