export interface GoogleReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  text: string;
  service: string;
  location: string;
}

export const reviewsData: GoogleReview[] = [
  {
    id: 'rev-1',
    author: 'Sarah Jenkins',
    rating: 5,
    date: '2 weeks ago',
    text: 'Our furnace completely quit in the middle of a freezing February night in Pasadena. Cornett Heating & Cooling was a total lifesaver! Their emergency line connected instantly, a tech arrived within 45 minutes, and he had our system running perfectly in no time. Unbelievable response time and honest pricing!',
    service: 'Emergency Heating Repair',
    location: 'Pasadena, MD'
  },
  {
    id: 'rev-2',
    author: 'Mark Henderson',
    rating: 5,
    date: '3 weeks ago',
    text: 'We hired Cornett to install a high-efficiency central air conditioning system for our home in Gibson Island. The service was pristine from start to finish. The team kept the work area clean, walked us through the equipment settings, and the new unit is whisper quiet. Very highly recommended!',
    service: 'AC Replacement & Installation',
    location: 'Gibson Island, MD'
  },
  {
    id: 'rev-3',
    author: 'David L. Kelly',
    rating: 5,
    date: '1 month ago',
    text: 'Extremely professional and thorough. Had them out for annual preventative heating maintenance in Severna Park. They performed a comprehensive check of our system and safety controls, showing me exactly where worn parts needed adjusting before winter. Great local contractor!',
    service: 'Furnace Preventative Tune-Up',
    location: 'Severna Park, MD'
  },
  {
    id: 'rev-4',
    author: 'Emily Roberts',
    rating: 5,
    date: '2 months ago',
    text: 'Prompt, polite, and highly skilled! Our air conditioner stopped blowing cold air during the peak of Maryland summer. They quickly diagnosed a failed start capacitor, replaced it from their stocked truck, and had cooling restored in under an hour. Absolute lifesavers!',
    service: 'Same-Day AC Repair',
    location: 'Riviera Beach, MD'
  },
  {
    id: 'rev-5',
    author: 'Thomas Miller',
    rating: 5,
    date: '3 months ago',
    text: 'Excellent upgrade process! We transitioned to an energy-saving heat pump system. Cornett provided the most competitive quote and completed the job on schedule. They also provided extensive documentation to make claiming our federal energy tax credits simple. Amazing company!',
    service: 'High-Efficiency Heat Pump Installation',
    location: 'Lake Shore, MD'
  },
  {
    id: 'rev-6',
    author: 'Rebecca Thompson',
    rating: 5,
    date: '4 months ago',
    text: 'Outstanding duct cleaning and UV air purifier installation. We scheduled this due to my daughter’s severe dust allergies. The air feels remarkably cleaner and we noticed a visible reduction in dust settling on furniture. The technicians were courteous and professional throughout.',
    service: 'Duct Cleaning & UV Air Purifier',
    location: 'Glen Burnie, MD'
  }
];
