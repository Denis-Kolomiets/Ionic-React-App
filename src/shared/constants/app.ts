import * as process from 'process';

export const APP_STORAGE_KEY = process.env.REACT_APP_STORAGE_KEY || '';
export const APP_STORAGE_AUTH_KEY = process.env.REACT_APP_STORAGE_AUTH_KEY || '';

export const DATE_TIME_FORMAT = 'MMM Do YY';
export const TIME_FORMAT = 'h:mm A';
export const DATE_DAY_MONTH = 'MMM D';
export const DATE_FOOL_MONTH_DAY = 'MMMM D';
export const TOOLTIP_CHART_DATE_FORMAT = 'M.d.yyyy';
export const TIME_FORMAT_DEFAULT = 'h:mm';
export const TIME_FORMAT_BE_SEND = 'YYYY-MM-DDTHH:mm';
export const DATE_FORMAT = 'MM/DD/YYYY';
export const DATE_FORMAT_WITHOUT_ZEROS = 'M/D/YYYY';
export const DATE_FORMAT_BE_SEND = 'YYYY-MM-DD';
export const MONTH_FORMAT = 'M';
export const MONTH_YEAR_FORMAT = 'MM/YYYY';
export const DATE_FORMAT_DOT = 'MM.DD.YYYY';
export const DATE_FORMAT_DOT_1_digit = 'M.D.YYYY';
export const TIMESTAMP_FORMAT = 'x';
export const TIME_EDIT_FORMAT = 'DD-MM-YYYY h:mm A';
export const DAILY_LOG_DATE_FORMAT = 'dddd, MMM D';
export const DATE_DAY_FULL_MONTH = 'DD MMMM';
export const DATE_UPDATE_FORMAT = 'MMM D, YYYY';
export const RANGE_CHART_FORMAT = 'MMMM D, YYYY';
export const DAY_NAME_FORMAT = 'dddd';
export const YEAR_FORMAT = 'YYYY';
export const SELECT_DATE_PICKER_FORMAT = 'ddd, MMM D';
export const MONTH_FULL_FORMAT = 'MMMM';
export const FORMAT_SQUASH_DATE_TIME = 'YYYY-MM-DDTHH:mm:ssZ';
export const REST_API = process.env.REACT_APP_REST_API;

export const TIME_ZONES = [
  '-1200',
  '-1100',
  '-1000',
  '-0900',
  '-0800',
  '-0700',
  '-0600',
  '-0500',
  '-0400',
  '-0330',
  '-0300',
  '-0200',
  '-0100',
  '+0000',
  '+0100',
  '+0200',
  '+0300',
  '+0330',
  '+0400',
  '+0430',
  '+0500',
  '+0530',
  '+0545',
  '+0600',
  '+0630',
  '+0700',
  '+0800',
  '+0900',
  '+0930',
  '+1000',
  '+1100',
  '+1200',
  '+1245',
  '+1300',
];
