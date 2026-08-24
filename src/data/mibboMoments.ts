import busLateImage from '../assets/images/mibbo_moment_bus_late.svg';
import nothingHappenedImage from '../assets/images/mibbo_moment_nothing_happened.svg';
import threeSeventeenImage from '../assets/images/mibbo_moment_317_pm.svg';
import internetImage from '../assets/images/mibbo_moment_the_internet.svg';
import tabsImage from '../assets/images/mibbo_moment_too_many_tabs.svg';
import somewhereImage from '../assets/images/mibbo_moment_somewhere.svg';

export type MibboMomentCategory = 'IRL' | 'INTERNET' | 'WORLD';

export interface MibboMoment {
  id: string;
  title: string;
  category: MibboMomentCategory;
  caption: string;
  image: string;
  date?: string;
}

export const MIBBO_MOMENTS: MibboMoment[] = [
  {
    id: 'moment-bus-late',
    title: 'THE BUS WAS LATE',
    category: 'IRL',
    caption: 'MIBBO waited.',
    image: busLateImage,
    date: '3:14 PM',
  },
  {
    id: 'moment-nothing-happened',
    title: 'NOTHING HAPPENED',
    category: 'IRL',
    caption: 'it was nice.',
    image: nothingHappenedImage,
    date: '11:02 AM',
  },
  {
    id: 'moment-317-pm',
    title: '3:17 PM',
    category: 'IRL',
    caption: 'MIBBO was here.',
    image: threeSeventeenImage,
    date: '3:17 PM',
  },
  {
    id: 'moment-the-internet',
    title: 'THE INTERNET',
    category: 'INTERNET',
    caption: 'everyone is arguing again.',
    image: internetImage,
    date: '9:41 PM',
  },
  {
    id: 'moment-too-many-tabs',
    title: 'TOO MANY TABS',
    category: 'INTERNET',
    caption: 'this seems unnecessary.',
    image: tabsImage,
    date: '1:08 AM',
  },
  {
    id: 'moment-somewhere',
    title: 'SOMEWHERE',
    category: 'WORLD',
    caption: 'MIBBO knows this place.',
    image: somewhereImage,
    date: 'overheard',
  },
];
