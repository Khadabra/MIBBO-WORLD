export type MibboLogCategory = 'INTERNET' | 'IRL' | 'EXISTENTIAL';

export interface MibboLogEntry {
  id: string;
  category: MibboLogCategory;
  time: string;
  text: string;
  quote?: string;
  response?: string;
  additional?: string;
  closing?: string;
  status?: string;
}

export const MIBBO_LOGS: MibboLogEntry[] = [
  {
    id: 'log-01',
    category: 'INTERNET',
    time: '08:41',
    text: 'the internet is arguing again.',
    response: 'MIBBO has decided not to participate.',
    status: 'probably fine.',
  },
  {
    id: 'log-02',
    category: 'IRL',
    time: '10:12',
    text: 'went outside today.',
    response: 'there was a bird.',
    additional: 'the bird seemed busy.',
    closing: 'MIBBO respects this.',
  },
  {
    id: 'log-03',
    category: 'EXISTENTIAL',
    time: '11:03',
    text: 'MIBBO has been staring at the same wall for 14 minutes.',
    closing: 'the wall remains undefeated.',
  },
  {
    id: 'log-04',
    category: 'INTERNET',
    time: '13:27',
    text: 'someone said',
    quote: 'we are so back.',
    response: 'MIBBO was never gone.',
    closing: 'he was eating.',
  },
  {
    id: 'log-05',
    category: 'IRL',
    time: '14:08',
    text: 'opened the fridge.',
    response: 'nothing new happened.',
    closing: 'closed the fridge.',
    status: 'noted.',
  },
  {
    id: 'log-06',
    category: 'EXISTENTIAL',
    time: '16:44',
    text: 'today MIBBO had a thought.',
    closing: 'it left shortly after.',
  },
  {
    id: 'log-07',
    category: 'INTERNET',
    time: '18:21',
    text: '47 tabs are open.',
    response: 'nobody knows why.',
    closing: 'MIBBO is one of them.',
  },
  {
    id: 'log-08',
    category: 'IRL',
    time: '19:05',
    text: 'MIBBO went for a walk.',
    response: 'came back.',
    closing: 'this was the plan.',
  },
  {
    id: 'log-09',
    category: 'EXISTENTIAL',
    time: '21:17',
    text: 'perhaps everything has a meaning.',
    response: 'perhaps not.',
    closing: 'MIBBO will investigate tomorrow.',
  },
  {
    id: 'log-10',
    category: 'INTERNET',
    time: '23:58',
    text: 'the timeline is moving very fast.',
    response: 'MIBBO has chosen',
    closing: 'to remain approximately the same speed.',
    status: 'we move.',
  },
];