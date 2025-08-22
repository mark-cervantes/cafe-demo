import React from 'react';
interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
  favoriteEra: string;
}
const TeamSection: React.FC = () => {
  const teamMembers: TeamMember[] = [{
    name: 'Min-Ji Kim',
    role: 'Co-founder & Head Chef',
    bio: "A culinary arts graduate with a passion for creating dishes that tell a story. Min-Ji's favorite Taylor Swift song is 'All Too Well (10 Minute Version)' and she's been a fan since the Fearless era.",
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    favoriteEra: 'Red'
  }, {
    name: 'Jun Tanaka',
    role: 'Co-founder & Cafe Manager',
    bio: "With a background in hospitality and business, Jun ensures that every customer has a magical experience. He discovered Taylor's music during the 1989 era and has been hooked ever since.",
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    favoriteEra: '1989'
  }, {
    name: 'Ling Chen',
    role: 'Pastry Chef',
    bio: "Ling's delicate pastries and desserts are inspired by the dreamy aesthetics of Taylor's folklore and evermore albums. She's known for creating the 'Cardigan Cookie' that went viral on social media.",
    image: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    favoriteEra: 'folklore'
  }, {
    name: 'Raj Patel',
    role: 'Head Barista',
    bio: "Raj is a coffee artist who creates our signature Swift-inspired drinks. He's a music enthusiast who can often be heard singing along to 'Lover' while crafting the perfect latte.",
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    favoriteEra: 'Lover'
  }];
  return <section className="mb-16">
      <h2 className="text-3xl font-serif font-bold text-neutral-800 mb-8 text-center">
        Meet Our Team
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {teamMembers.map((member, index) => <div key={index} className="bg-white rounded-lg overflow-hidden shadow-md">
            <div className="h-64 overflow-hidden">
              <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
            </div>
            <div className="p-5">
              <h3 className="text-xl font-medium text-neutral-800 mb-1">
                {member.name}
              </h3>
              <p className="text-amber-700 font-medium text-sm mb-3">
                {member.role}
              </p>
              <p className="text-neutral-600 text-sm mb-3">{member.bio}</p>
              <div className="flex items-center">
                <span className="text-xs text-neutral-500">Favorite Era: </span>
                <span className="ml-1 text-xs font-medium text-amber-700">
                  {member.favoriteEra}
                </span>
              </div>
            </div>
          </div>)}
      </div>
    </section>;
};
export default TeamSection;