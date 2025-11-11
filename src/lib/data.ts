import type { User, Category, Question, LeaderboardEntry, Quiz } from './types';
import { Atom, BookOpen, Dribbble, Landmark, BrainCircuit, Film, Smile } from 'lucide-react';

export const users: User[] = [
  { id: '1', username: 'QuizMaster', email: 'admin@example.com', avatar: '1', totalScore: 1250, badges: ['Top Scorer', 'Science Whiz'], role: 'admin' },
  { id: '2', username: 'PlayerOne', email: 'player1@example.com', avatar: '2', totalScore: 800, badges: ['Rookie'], role: 'player' },
  { id: '3', username: 'JaneDoe', email: 'player2@example.com', avatar: '3', totalScore: 1100, badges: ['History Buff'], role: 'player' },
  { id: '4', username: 'CodeNinja', email: 'player3@example.com', avatar: '4', totalScore: 950, badges: [], role: 'player' },
];

export const categories: Category[] = [
  { id: 'science', name: 'Science', description: 'Test your knowledge of the natural and physical world.', icon: Atom },
  { id: 'history', name: 'History', description: 'From ancient civilizations to modern times.', icon: Landmark },
  { id: 'sports', name: 'Sports', description: 'Questions about your favorite games and athletes.', icon: Dribbble },
  { id: 'literature', name: 'Literature', description: 'Classic books, famous authors, and literary terms.', icon: BookOpen },
  { id: 'general', name: 'General Knowledge', description: 'A mix of topics to challenge everyone.', icon: BrainCircuit },
  { id: 'movies', name: 'Movies', description: 'From blockbuster hits to indie gems.', icon: Film },
  { id: 'kids', name: 'Kids', description: 'Fun and easy questions for the little ones.', icon: Smile },
];

export const questions: Question[] = [
  // Kids
  { id: 'k1', category: 'kids', difficulty: 'Kids', type: 'mcq', questionText: 'What color is a banana?', options: ['Red', 'Yellow', 'Blue', 'Green'], correctOptionIndex: 1 },
  { id: 'k2', category: 'kids', difficulty: 'Kids', type: 'mcq', questionText: 'How many legs does a spider have?', options: ['4', '6', '8', '10'], correctOptionIndex: 2 },
  { id: 'k3', category: 'kids', difficulty: 'Kids', type: 'true-false', questionText: 'A cow says "Moo".', options: ['True', 'False'], correctOptionIndex: 0 },
  { id: 'k4', category: 'kids', difficulty: 'Kids', type: 'mcq', questionText: 'Which animal is known as the king of the jungle?', options: ['Tiger', 'Elephant', 'Lion', 'Giraffe'], correctOptionIndex: 2 },
  { id: 'k5', category: 'kids', difficulty: 'Kids', type: 'mcq', questionText: 'What shape is a ball?', options: ['Square', 'Circle', 'Triangle', 'Star'], correctOptionIndex: 1 },
  { id: 'k6', category: 'kids', difficulty: 'Kids', type: 'true-false', questionText: 'Ice is hot.', options: ['True', 'False'], correctOptionIndex: 1 },
  { id: 'k7', category: 'kids', difficulty: 'Kids', type: 'mcq', questionText: 'Which of these is a fruit?', options: ['Carrot', 'Broccoli', 'Apple', 'Potato'], correctOptionIndex: 2 },
  { id: 'k8', category: 'kids', difficulty: 'Kids', type: 'mcq', questionText: 'What do you use to write on a blackboard?', options: ['Pen', 'Pencil', 'Chalk', 'Crayon'], correctOptionIndex: 2 },
  { id: 'k9', category: 'kids', difficulty: 'Kids', type: 'true-false', questionText: 'Fish can fly.', options: ['True', 'False'], correctOptionIndex: 1 },
  { id: 'k10', category: 'kids', difficulty: 'Kids', type: 'mcq', questionText: 'How many days are in a week?', options: ['5', '6', '7', '8'], correctOptionIndex: 2 },
  { id: 'k11', category: 'kids', difficulty: 'Kids', type: 'mcq', questionText: 'What is the color of the sun?', options: ['Blue', 'Green', 'Yellow', 'Red'], correctOptionIndex: 2 },
  { id: 'k12', category: 'kids', difficulty: 'Kids', type: 'mcq', questionText: 'Which animal barks?', options: ['Cat', 'Dog', 'Bird', 'Fish'], correctOptionIndex: 1 },
  { id: 'k13', category: 'kids', difficulty: 'Kids', type: 'true-false', questionText: 'We use our eyes to see.', options: ['True', 'False'], correctOptionIndex: 0 },
  { id: 'k14', category: 'kids', difficulty: 'Kids', type: 'mcq', questionText: 'Which of these is a number?', options: ['A', 'B', '3', 'D'], correctOptionIndex: 2 },
  { id: 'k15', category: 'kids', difficulty: 'Kids', type: 'mcq', questionText: 'What do bees make?', options: ['Milk', 'Honey', 'Juice', 'Water'], correctOptionIndex: 1 },
  { id: 'k16', category: 'kids', difficulty: 'Kids', type: 'mcq', questionText: 'What color is a strawberry?', options: ['Blue', 'Yellow', 'Red', 'Green'], correctOptionIndex: 2 },
  { id: 'k17', category: 'kids', difficulty: 'Kids', type: 'true-false', questionText: 'A car has two wheels.', options: ['True', 'False'], correctOptionIndex: 1 },
  { id: 'k18', category: 'kids', difficulty: 'Kids', type: 'mcq', questionText: 'Which animal says "oink"?', options: ['Sheep', 'Pig', 'Horse', 'Chicken'], correctOptionIndex: 1 },
  { id: 'k19', category: 'kids', difficulty: 'Kids', type: 'mcq', questionText: 'How many fingers do you have on one hand?', options: ['3', '4', '5', '6'], correctOptionIndex: 2 },
  { id: 'k20', category: 'kids', difficulty: 'Kids', type: 'true-false', questionText: 'The sun rises in the west.', options: ['True', 'False'], correctOptionIndex: 1 },

  // Science - Easy
  { id: 'q1', category: 'science', difficulty: 'Easy', type: 'mcq', questionText: 'What is the chemical symbol for water?', options: ['O2', 'H2O', 'CO2', 'NaCl'], correctOptionIndex: 1 },
  { id: 'q2', category: 'science', difficulty: 'Easy', type: 'true-false', questionText: 'The Earth is flat.', options: ['True', 'False'], correctOptionIndex: 1 },
  { id: 'q15', category: 'science', difficulty: 'Easy', type: 'mcq', questionText: 'What is the largest planet in our solar system?', options: ['Earth', 'Mars', 'Jupiter', 'Saturn'], correctOptionIndex: 2 },
  { id: 'q16', category: 'science', difficulty: 'Easy', type: 'mcq', questionText: 'What force pulls objects towards the center of the Earth?', options: ['Magnetism', 'Gravity', 'Friction', 'Tension'], correctOptionIndex: 1 },
  { id: 'q17', category: 'science', difficulty: 'Easy', type: 'true-false', questionText: 'An insect has 6 legs.', options: ['True', 'False'], correctOptionIndex: 0 },
  { id: 'q40', category: 'science', difficulty: 'Easy', type: 'mcq', questionText: 'What do bees produce?', options: ['Milk', 'Honey', 'Silk', 'Wool'], correctOptionIndex: 1 },
  { id: 'q41', category: 'science', difficulty: 'Easy', type: 'true-false', questionText: 'A snail is a mammal.', options: ['True', 'False'], correctOptionIndex: 1 },
  { id: 'q42', category: 'science', difficulty: 'Easy', type: 'mcq', questionText: 'How many hearts does an octopus have?', options: ['1', '2', '3', '4'], correctOptionIndex: 2 },
  { id: 'q65', category: 'science', difficulty: 'Easy', type: 'mcq', questionText: 'What part of the plant conducts photosynthesis?', options: ['Stem', 'Root', 'Leaf', 'Flower'], correctOptionIndex: 2 },
  { id: 'q66', category: 'science', difficulty: 'Easy', type: 'true-false', questionText: 'Sound travels faster in water than in air.', options: ['True', 'False'], correctOptionIndex: 0 },
  { id: 'q67', category: 'science', difficulty: 'Easy', type: 'mcq', questionText: 'Which is the largest mammal?', options: ['Elephant', 'Blue Whale', 'Giraffe', 'Great White Shark'], correctOptionIndex: 1 },
  { id: 'q68', category: 'science', difficulty: 'Easy', type: 'mcq', questionText: 'What gas do plants absorb from the atmosphere?', options: ['Oxygen', 'Nitrogen', 'Carbon Dioxide', 'Hydrogen'], correctOptionIndex: 2 },
  { id: 'q69', category: 'science', difficulty: 'Easy', type: 'true-false', questionText: 'The human skeleton is made up of 206 bones.', options: ['True', 'False'], correctOptionIndex: 0 },
  { id: 'q93', category: 'science', difficulty: 'Easy', type: 'mcq', questionText: 'What is the freezing point of water in Celsius?', options: ['0°C', '32°C', '-10°C', '100°C'], correctOptionIndex: 0 },
  { id: 'q94', category: 'science', difficulty: 'Easy', type: 'true-false', questionText: 'Butterflies taste with their feet.', options: ['True', 'False'], correctOptionIndex: 0 },
  { id: 'q95', category: 'science', difficulty: 'Easy', type: 'mcq', questionText: 'Which planet is closest to the Sun?', options: ['Venus', 'Mercury', 'Earth', 'Mars'], correctOptionIndex: 1 },

  // Science - Medium
  { id: 'q3', category: 'science', difficulty: 'Medium', type: 'mcq', questionText: 'Which planet is known as the Red Planet?', options: ['Earth', 'Mars', 'Jupiter', 'Venus'], correctOptionIndex: 1 },
  { id: 'q18', category: 'science', difficulty: 'Medium', type: 'mcq', questionText: 'What is the powerhouse of the cell?', options: ['Nucleus', 'Ribosome', 'Mitochondrion', 'Cell Wall'], correctOptionIndex: 2 },
  { id: 'q19', category: 'science', difficulty: 'Medium', type: 'true-false', questionText: 'Photosynthesis is the process plants use to make their food.', options: ['True', 'False'], correctOptionIndex: 0 },
  { id: 'q43', category: 'science', difficulty: 'Medium', type: 'mcq', questionText: 'What is the boiling point of water at sea level in Celsius?', options: ['90°C', '100°C', '110°C', '120°C'], correctOptionIndex: 1 },
  { id: 'q44', category: 'science', difficulty: 'Medium', type: 'mcq', questionText: 'Which element has the atomic number 1?', options: ['Helium', 'Oxygen', 'Hydrogen', 'Carbon'], correctOptionIndex: 2 },
  { id: 'q70', category: 'science', difficulty: 'Medium', type: 'mcq', questionText: 'What is the hardest substance in the human body?', options: ['Bone', 'Tooth Enamel', 'Dentin', 'Femur'], correctOptionIndex: 1 },
  { id: 'q71', category: 'science', difficulty: 'Medium', type: 'true-false', questionText: 'Light is composed of particles called photons.', options: ['True', 'False'], correctOptionIndex: 0 },
  { id: 'q72', category: 'science', difficulty: 'Medium', type: 'mcq', questionText: 'What is the chemical formula for table salt?', options: ['NaCl', 'KCl', 'H2O', 'C6H12O6'], correctOptionIndex: 0 },
  { id: 'q96', category: 'science', difficulty: 'Medium', type: 'mcq', questionText: 'What is the chemical symbol for gold?', options: ['Ag', 'Au', 'Pb', 'Fe'], correctOptionIndex: 1 },
  { id: 'q97', category: 'science', difficulty: 'Medium', type: 'true-false', questionText: 'Antibiotics are effective against viruses.', options: ['True', 'False'], correctOptionIndex: 1 },
  { id: 'q98', category: 'science', difficulty: 'Medium', type: 'mcq', questionText: 'How long does it take for light from the Sun to reach Earth?', options: ['8 minutes', '8 seconds', '8 hours', '8 days'], correctOptionIndex: 0 },
  
  // Science - Hard
  { id: 'q4', category: 'science', difficulty: 'Hard', type: 'mcq', questionText: 'What is the speed of light?', options: ['300,000 km/s', '150,000 km/s', '500,000 km/s', '1,000,000 km/s'], correctOptionIndex: 0 },
  { id: 'q20', category: 'science', difficulty: 'Hard', type: 'mcq', questionText: 'What is the most abundant gas in the Earth\'s atmosphere?', options: ['Oxygen', 'Hydrogen', 'Nitrogen', 'Carbon Dioxide'], correctOptionIndex: 2 },
  { id: 'q21', category: 'science', difficulty: 'Hard', type: 'mcq', questionText: 'Who developed the theory of relativity?', options: ['Isaac Newton', 'Galileo Galilei', 'Albert Einstein', 'Stephen Hawking'], correctOptionIndex: 2 },
  { id: 'q45', category: 'science', difficulty: 'Hard', type: 'mcq', questionText: 'What is the most common element in the universe?', options: ['Oxygen', 'Carbon', 'Hydrogen', 'Helium'], correctOptionIndex: 2 },
  { id: 'q46', category: 'science', difficulty: 'Hard', type: 'mcq', questionText: 'What is the study of fungi called?', options: ['Botany', 'Mycology', 'Zoology', 'Virology'], correctOptionIndex: 1 },
  { id: 'q73', category: 'science', difficulty: 'Hard', type: 'mcq', questionText: 'What is the name of the process where a solid turns directly into a gas?', options: ['Evaporation', 'Condensation', 'Sublimation', 'Deposition'], correctOptionIndex: 2 },
  { id: 'q74', category: 'science', difficulty: 'Hard', type: 'true-false', questionText: 'The asteroid belt is located between Mars and Jupiter.', options: ['True', 'False'], correctOptionIndex: 0 },
  { id: 'q99', category: 'science', difficulty: 'Hard', type: 'mcq', questionText: 'What is a tokamak?', options: ['A type of star', 'A particle accelerator', 'A fusion reactor device', 'A mathematical theorem'], correctOptionIndex: 2 },
  { id: 'q100', category: 'science', difficulty: 'Hard', type: 'mcq', questionText: 'What is the Heisenberg Uncertainty Principle?', options: ['A law of thermodynamics', 'A principle of quantum mechanics', 'A theory of special relativity', 'A law of electromagnetism'], correctOptionIndex: 1 },

  // History - Easy
  { id: 'q5', category: 'history', difficulty: 'Easy', type: 'mcq', questionText: 'Who was the first President of the United States?', options: ['Abraham Lincoln', 'Thomas Jefferson', 'George Washington', 'John Adams'], correctOptionIndex: 2 },
  { id: 'q22', category: 'history', difficulty: 'Easy', type: 'mcq', questionText: 'Which ancient civilization built the pyramids?', options: ['Greeks', 'Romans', 'Egyptians', 'Mayans'], correctOptionIndex: 2 },
  { id: 'q47', category: 'history', difficulty: 'Easy', type: 'true-false', questionText: 'The Great Wall of China is visible from the moon.', options: ['True', 'False'], correctOptionIndex: 1 },
  { id: 'q48', category: 'history', difficulty: 'Easy', type: 'mcq', questionText: 'Who was the famous queen of ancient Egypt known for her beauty?', options: ['Nefertiti', 'Hatshepsut', 'Cleopatra', 'Ankhesenamun'], correctOptionIndex: 2 },
  { id: 'q75', category: 'history', difficulty: 'Easy', type: 'mcq', questionText: 'In which city would you find the Colosseum?', options: ['Athens', 'Rome', 'Alexandria', 'Constantinople'], correctOptionIndex: 1 },
  { id: 'q76', category: 'history', difficulty: 'Easy', type: 'true-false', questionText: 'The first man to walk on the moon was Neil Armstrong.', options: ['True', 'False'], correctOptionIndex: 0 },
  { id: 'q77', category: 'history', difficulty: 'Easy', type: 'mcq', questionText: 'Who invented the telephone?', options: ['Thomas Edison', 'Nikola Tesla', 'Alexander Graham Bell', 'Guglielmo Marconi'], correctOptionIndex: 2 },
  { id: 'q101', category: 'history', difficulty: 'Easy', type: 'mcq', questionText: 'Which country gifted the Statue of Liberty to the USA?', options: ['Spain', 'United Kingdom', 'France', 'Italy'], correctOptionIndex: 2 },
  { id: 'q102', category: 'history', difficulty: 'Easy', type: 'true-false', questionText: 'The Vikings were from Scandinavia.', options: ['True', 'False'], correctOptionIndex: 0 },
  { id: 'q103', category: 'history', difficulty: 'Easy', type: 'mcq', questionText: 'Who was the first female pilot to fly solo across the Atlantic?', options: ['Bessie Coleman', 'Harriet Quimby', 'Jacqueline Cochran', 'Amelia Earhart'], correctOptionIndex: 3 },
  
  // History - Medium
  { id: 'q6', category: 'history', difficulty: 'Medium', type: 'true-false', questionText: 'The Titanic sank in 1912.', options: ['True', 'False'], correctOptionIndex: 0 },
  { id: 'q23', category: 'history', difficulty: 'Medium', type: 'mcq', questionText: 'Who discovered America in 1492?', options: ['Ferdinand Magellan', 'Christopher Columbus', 'Vasco da Gama', 'Marco Polo'], correctOptionIndex: 1 },
  { id: 'q49', category: 'history', difficulty: 'Medium', type: 'mcq', questionText: 'The Magna Carta was signed by which English king?', options: ['King Henry VIII', 'King John', 'King Richard the Lionheart', 'King Edward I'], correctOptionIndex: 1 },
  { id: 'q50', category: 'history', difficulty: 'Medium', type: 'mcq', questionText: 'The Hundred Years\' War was fought between which two countries?', options: ['England and France', 'Spain and Portugal', 'Rome and Carthage', 'Germany and Russia'], correctOptionIndex: 0 },
  { id: 'q78', category: 'history', difficulty: 'Medium', type: 'mcq', questionText: 'Which empire was ruled by Genghis Khan?', options: ['Roman Empire', 'Ottoman Empire', 'Mongol Empire', 'British Empire'], correctOptionIndex: 2 },
  { id: 'q79', category: 'history', difficulty: 'Medium', type: 'true-false', questionText: 'The American Civil War was fought in the 18th century.', options: ['True', 'False'], correctOptionIndex: 1 },
  { id: 'q104', category: 'history', difficulty: 'Medium', type: 'mcq', questionText: 'What event started World War I?', options: ['Invasion of Poland', 'Attack on Pearl Harbor', 'Assassination of Archduke Franz Ferdinand', 'The sinking of the Lusitania'], correctOptionIndex: 2 },
  { id: 'q105', category: 'history', difficulty: 'Medium', type: 'mcq', questionText: 'In which country did the Industrial Revolution begin?', options: ['United States', 'France', 'Germany', 'United Kingdom'], correctOptionIndex: 3 },

  // History - Hard
  { id: 'q7', category: 'history', difficulty: 'Hard', type: 'mcq', questionText: 'In which year did World War II end?', options: ['1943', '1944', '1945', '1946'], correctOptionIndex: 2 },
  { id: 'q24', category: 'history', difficulty: 'Hard', type: 'mcq', questionText: 'The Renaissance began in which country?', options: ['France', 'Spain', 'Italy', 'England'], correctOptionIndex: 2 },
  { id: 'q51', category: 'history', difficulty: 'Hard', type: 'mcq', questionText: 'Who was the first emperor of Rome?', options: ['Julius Caesar', 'Augustus', 'Nero', 'Constantine'], correctOptionIndex: 1 },
  { id: 'q52', category: 'history', difficulty: 'Hard', type: 'mcq', questionText: 'The Battle of Waterloo in 1815 marked the final defeat of which famous leader?', options: ['Genghis Khan', 'Alexander the Great', 'Napoleon Bonaparte', 'Attila the Hun'], correctOptionIndex: 2 },
  { id: 'q80', category: 'history', difficulty: 'Hard', type: 'mcq', questionText: 'What was the name of the ship that brought the Pilgrims to America in 1620?', options: ['The Santa Maria', 'The Discovery', 'The Mayflower', 'The Susan Constant'], correctOptionIndex: 2 },
  { id: 'q106', category: 'history', difficulty: 'Hard', type: 'mcq', questionText: 'What was the "Manhattan Project"?', options: ['A plan to build a new capital city', 'The project to develop the atomic bomb', 'A social housing program', 'A space exploration mission'], correctOptionIndex: 1 },
  { id: 'q107', category: 'history', difficulty: 'Hard', type: 'mcq', questionText: 'The ancient city of Carthage is located in which modern-day country?', options: ['Egypt', 'Greece', 'Tunisia', 'Italy'], correctOptionIndex: 2 },
  
  // Sports - Easy
  { id: 'q8', category: 'sports', difficulty: 'Easy', type: 'true-false', questionText: 'A standard soccer ball has 32 panels.', options: ['True', 'False'], correctOptionIndex: 0 },
  { id: 'q25', category: 'sports', difficulty: 'Easy', type: 'mcq', questionText: 'How many players are on a basketball team on the court?', options: ['5', '6', '7', '11'], correctOptionIndex: 0 },
  { id: 'q53', category: 'sports', difficulty: 'Easy', type: 'mcq', questionText: 'What is the most popular sport in the world?', options: ['Basketball', 'Cricket', 'Soccer (Football)', 'Tennis'], correctOptionIndex: 2 },
  { id: 'q81', category: 'sports', difficulty: 'Easy', type: 'mcq', questionText: 'Which sport is played at Wimbledon?', options: ['Golf', 'Tennis', 'Cricket', 'Rugby'], correctOptionIndex: 1 },
  { id: 'q108', category: 'sports', difficulty: 'Easy', 'type': 'mcq', questionText: 'How long is a marathon?', options: ['26.2 miles', '13.1 miles', '50 miles', '10 miles'], correctOptionIndex: 0 },
  { id: 'q109', category: 'sports', difficulty: 'Easy', 'type': 'true-false', questionText: 'In baseball, a home run scores one point.', options: ['True', 'False'], correctOptionIndex: 0 },

  // Sports - Medium
  { id: 'q9', category: 'sports', difficulty: 'Medium', type: 'mcq', questionText: 'Which country won the first ever FIFA World Cup in 1930?', options: ['Brazil', 'Argentina', 'Uruguay', 'Italy'], correctOptionIndex: 2 },
  { id: 'q26', category: 'sports', difficulty: 'Medium', type: 'mcq', questionText: 'In which sport would you perform a slam dunk?', options: ['Volleyball', 'Basketball', 'Tennis', 'Hockey'], correctOptionIndex: 1 },
  { id: 'q54', category: 'sports', difficulty: 'Medium', type: 'mcq', questionText: 'In tennis, what is a score of 40-40 called?', options: ['Advantage', 'Love', 'Match Point', 'Deuce'], correctOptionIndex: 3 },
  { id: 'q82', category: 'sports', difficulty: 'Medium', type: 'mcq', questionText: 'The Super Bowl is the championship game of which sport?', options: ['Baseball', 'American Football', 'Basketball', 'Ice Hockey'], correctOptionIndex: 1 },
  { id: 'q110', category: 'sports', difficulty: 'Medium', type: 'mcq', questionText: 'Which boxer was known as "The Greatest"?', options: ['Mike Tyson', 'Muhammad Ali', 'Floyd Mayweather', 'Joe Frazier'], correctOptionIndex: 1 },
  { id: 'q111', category: 'sports', difficulty: 'Medium', type: 'mcq', questionText: 'How many rings are on the Olympic flag?', options: ['4', '5', '6', '7'], correctOptionIndex: 1 },
  
  // Sports - Hard
  { id: 'q10', category: 'sports', difficulty: 'Hard', type: 'mcq', questionText: 'How many NBA championships did Michael Jordan win with the Chicago Bulls?', options: ['4', '5', '6', '7'], correctOptionIndex: 2 },
  { id: 'q27', category: 'sports', difficulty: 'Hard', type: 'mcq', questionText: 'Which athlete has won the most Olympic medals?', options: ['Usain Bolt', 'Michael Phelps', 'Larisa Latynina', 'Paavo Nurmi'], correctOptionIndex: 1 },
  { id: 'q55', category: 'sports', difficulty: 'Hard', type: 'mcq', questionText: 'Which country has won the most FIFA World Cups?', options: ['Germany', 'Brazil', 'Italy', 'Argentina'], correctOptionIndex: 1 },
  { id: 'q83', category: 'sports', difficulty: 'Hard', type: 'mcq', questionText: 'In boxing, what does "TKO" stand for?', options: ['Total Knock Out', 'Technical Knock Out', 'Time Keep Out', 'Throw in a KO'], correctOptionIndex: 1 },
  { id: 'q112', category: 'sports', difficulty: 'Hard', type: 'mcq', questionText: 'In cricket, what is a "hat-trick"?', options: ['Hitting the ball out of the stadium', 'Taking three wickets with three consecutive balls', 'Scoring 100 runs', 'Winning three matches in a row'], correctOptionIndex: 1 },
  { id: 'q113', category: 'sports', difficulty: 'Hard', type: 'mcq', questionText: 'The "Tour de France" is a famous competition in which sport?', options: ['Running', 'Swimming', 'Cycling', 'Skiing'], correctOptionIndex: 2 },
  
  // Literature - Easy
  { id: 'q11', category: 'literature', difficulty: 'Easy', type: 'mcq', questionText: 'Who wrote "Romeo and Juliet"?', options: ['Charles Dickens', 'William Shakespeare', 'Jane Austen', 'Mark Twain'], correctOptionIndex: 1 },
  { id: 'q28', category: 'literature', difficulty: 'Easy', type: 'mcq', questionText: 'Which book series is about a young wizard named Harry Potter?', options: ['The Lord of the Rings', 'The Chronicles of Narnia', 'Harry Potter', 'A Song of Ice and Fire'], correctOptionIndex: 2 },
  { id: 'q56', category: 'literature', difficulty: 'Easy', type: 'mcq', questionText: 'Who wrote "The Cat in the Hat"?', options: ['Roald Dahl', 'Dr. Seuss', 'A. A. Milne', 'Beatrix Potter'], correctOptionIndex: 1 },
  { id: 'q84', category: 'literature', difficulty: 'Easy', type: 'mcq', questionText: 'What is the name of the boy who lives in the jungle in "The Jungle Book"?', options: ['Tarzan', 'Simba', 'Mowgli', 'Aladdin'], correctOptionIndex: 2 },
  { id: 'q114', category: 'literature', difficulty: 'Easy', type: 'mcq', questionText: 'Which fairy tale character had a fairy godmother and a glass slipper?', options: ['Sleeping Beauty', 'Cinderella', 'Snow White', 'Rapunzel'], correctOptionIndex: 1 },
  { id: 'q115', category: 'literature', difficulty: 'Easy', type: 'true-false', questionText: 'Sherlock Holmes is a famous detective created by Sir Arthur Conan Doyle.', options: ['True', 'False'], correctOptionIndex: 0 },

  // Literature - Medium
  { id: 'q12', category: 'literature', difficulty: 'Medium', type: 'true-false', questionText: 'The book "1984" was written by George Orwell.', options: ['True', 'False'], correctOptionIndex: 0 },
  { id: 'q29', category: 'literature', difficulty: 'Medium', type: 'mcq', questionText: 'In "The Hobbit", what kind of creature is Smaug?', options: ['Goblin', 'Dragon', 'Orc', 'Wizard'], correctOptionIndex: 1 },
  { id: 'q57', category: 'literature', difficulty: 'Medium', type: 'mcq', questionText: 'In Jane Austen\'s "Pride and Prejudice", what is the name of the main male character?', options: ['Mr. Bingley', 'Mr. Wickham', 'Mr. Collins', 'Mr. Darcy'], correctOptionIndex: 3 },
  { id: 'q85', category: 'literature', difficulty: 'Medium', type: 'mcq', questionText: 'Who is the author of the "A Song of Ice and Fire" series, which was adapted into the TV show "Game of Thrones"?', options: ['J.R.R. Tolkien', 'J.K. Rowling', 'George R.R. Martin', 'Stephen King'], correctOptionIndex: 2 },
  { id: 'q116', category: 'literature', difficulty: 'Medium', type: 'mcq', questionText: 'In Shakespeare\'s "Hamlet", what is the famous question Hamlet asks himself?', options: ['"Wherefore art thou Romeo?"', '"To be, or not to be?"', '"Is this a dagger which I see before me?"', '"What\'s in a name?"'], correctOptionIndex: 1 },
  { id: 'q117', category: 'literature', difficulty: 'Medium', type: 'mcq', questionText: 'Which novel features a captain obsessed with a white whale?', options: ['Treasure Island', 'Moby Dick', 'The Old Man and the Sea', '20,000 Leagues Under the Sea'], correctOptionIndex: 1 },
  
  // Literature - Hard
  { id: 'q30', category: 'literature', difficulty: 'Hard', type: 'mcq', questionText: 'Who wrote "To Kill a Mockingbird"?', options: ['Harper Lee', 'F. Scott Fitzgerald', 'Ernest Hemingway', 'John Steinbeck'], correctOptionIndex: 0 },
  { id: 'q58', category: 'literature', difficulty: 'Hard', type: 'mcq', questionText: 'What is the first line of Herman Melville\'s "Moby Dick"?', options: ['It was the best of times, it was the worst of times.', 'Call me Ishmael.', 'It is a truth universally acknowledged...', 'In a hole in the ground there lived a hobbit.'], correctOptionIndex: 1 },
  { id: 'q86', category: 'literature', difficulty: 'Hard', type: 'mcq', questionText: 'In Fyodor Dostoevsky\'s "Crime and Punishment", what is the name of the protagonist?', options: ['Alexei Vronsky', 'Pierre Bezukhov', 'Rodion Raskolnikov', 'Dmitri Karamazov'], correctOptionIndex: 2 },
  { id: 'q118', category: 'literature', difficulty: 'Hard', type: 'mcq', questionText: 'Which of these is a famous work by the Argentine author Jorge Luis Borges?', options: ['One Hundred Years of Solitude', 'The House of the Spirits', 'Ficciones', 'The Aleph'], correctOptionIndex: 3 },
  { id: 'q119', category: 'literature', difficulty: 'Hard', type: 'mcq', questionText: '"Ulysses" by James Joyce is famous for its use of which literary technique?', options: ['Stream of consciousness', 'Magical realism', 'Gothic horror', 'Postmodern irony'], correctOptionIndex: 0 },

  // General Knowledge - Easy
  { id: 'q13', category: 'general', difficulty: 'Easy', type: 'mcq', questionText: 'What is the capital of Japan?', options: ['Beijing', 'Seoul', 'Tokyo', 'Bangkok'], correctOptionIndex: 2 },
  { id: 'q31', category: 'general', difficulty: 'Easy', type: 'mcq', questionText: 'How many colors are in a rainbow?', options: ['5', '6', '7', '8'], correctOptionIndex: 2 },
  { id: 'q59', category: 'general', difficulty: 'Easy', type: 'mcq', questionText: 'What is the capital of France?', options: ['London', 'Berlin', 'Madrid', 'Paris'], correctOptionIndex: 3 },
  { id: 'q87', category: 'general', difficulty: 'Easy', type: 'mcq', questionText: 'Which animal is known as the "King of the Jungle"?', options: ['Tiger', 'Lion', 'Elephant', 'Bear'], correctOptionIndex: 1 },
  { id: 'q120', category: 'general', difficulty: 'Easy', type: 'mcq', questionText: 'How many hours are in a day?', options: ['12', '24', '36', '48'], correctOptionIndex: 1 },
  { id: 'q121', category: 'general', difficulty: 'Easy', type: 'mcq', questionText: 'What do you call the doctor for animals?', options: ['Dentist', 'Veterinarian', 'Surgeon', 'Therapist'], correctOptionIndex: 1 },

  // General Knowledge - Medium
  { id: 'q14', category: 'general', difficulty: 'Medium', type: 'mcq', questionText: 'Which is the largest ocean on Earth?', options: ['Atlantic', 'Indian', 'Arctic', 'Pacific'], correctOptionIndex: 3 },
  { id: 'q32', category: 'general', difficulty: 'Medium', type: 'mcq', questionText: 'What is the hardest natural substance on Earth?', options: ['Gold', 'Iron', 'Diamond', 'Quartz'], correctOptionIndex: 2 },
  { id: 'q60', category: 'general', difficulty: 'Medium', type: 'mcq', questionText: 'How many continents are there?', options: ['5', '6', '7', '8'], correctOptionIndex: 2 },
  { id: 'q88', category: 'general', difficulty: 'Medium', type: 'mcq', questionText: 'What is the currency of the United Kingdom?', options: ['Euro', 'Dollar', 'Pound Sterling', 'Yen'], correctOptionIndex: 2 },
  { id: 'q122', category: 'general', difficulty: 'Medium', type: 'mcq', questionText: 'Which country is home to the kangaroo?', options: ['South Africa', 'India', 'Australia', 'Brazil'], correctOptionIndex: 2 },
  { id: 'q123', category: 'general', difficulty: 'Medium', type: 'mcq', questionText: 'Who painted the ceiling of the Sistine Chapel?', options: ['Leonardo da Vinci', 'Raphael', 'Donatello', 'Michelangelo'], correctOptionIndex: 3 },

  // General Knowledge - Hard
  { id: 'q33', category: 'general', difficulty: 'Hard', type: 'mcq', questionText: 'Which country is known as the Land of the Rising Sun?', options: ['China', 'Japan', 'South Korea', 'Thailand'], correctOptionIndex: 1 },
  { id: 'q61', category: 'general', difficulty: 'Hard', type: 'mcq', questionText: 'Which artist painted the Mona Lisa?', options: ['Vincent van Gogh', 'Pablo Picasso', 'Leonardo da Vinci', 'Michelangelo'], correctOptionIndex: 2 },
  { id: 'q89', category: 'general', difficulty: 'Hard', type: 'mcq', questionText: 'What is the smallest country in the world?', options: ['Monaco', 'Nauru', 'Tuvalu', 'Vatican City'], correctOptionIndex: 3 },
  { id: 'q124', category: 'general', difficulty: 'Hard', type: 'mcq', questionText: 'What is the most spoken language in the world?', options: ['English', 'Mandarin Chinese', 'Spanish', 'Hindi'], correctOptionIndex: 1 },
  { id: 'q125', category: 'general', difficulty: 'Hard', type: 'mcq', questionText: 'Mount Everest is located in which mountain range?', options: ['The Andes', 'The Rockies', 'The Alps', 'The Himalayas'], correctOptionIndex: 3 },

  // Movies - Easy
  { id: 'q34', category: 'movies', difficulty: 'Easy', type: 'mcq', questionText: 'What is the name of the toy cowboy in Toy Story?', options: ['Buzz Lightyear', 'Woody', 'Mr. Potato Head', 'Rex'], correctOptionIndex: 1 },
  { id: 'q35', category: 'movies', difficulty: 'Easy', type: 'true-false', questionText: 'The movie "The Lion King" is set in Africa.', options: ['True', 'False'], correctOptionIndex: 0 },
  { id: 'q62', category: 'movies', difficulty: 'Easy', type: 'mcq', questionText: 'In the movie "Frozen", what is the name of the talking snowman?', options: ['Sven', 'Kristoff', 'Hans', 'Olaf'], correctOptionIndex: 3 },
  { id: 'q90', category: 'movies', difficulty: 'Easy', type: 'mcq', questionText: 'Which movie features a giant shark named Bruce?', options: ['Jaws', 'The Meg', 'Deep Blue Sea', 'Finding Nemo'], correctOptionIndex: 3 },
  { id: 'q126', category: 'movies', difficulty: 'Easy', type: 'mcq', questionText: 'What type of fish is Nemo in "Finding Nemo"?', options: ['Goldfish', 'Clownfish', 'Tuna', 'Shark'], correctOptionIndex: 1 },
  { id: 'q127', category: 'movies', difficulty: 'Easy', type: 'true-false', questionText: 'Hogwarts is the school for wizards in the Harry Potter series.', options: ['True', 'False'], correctOptionIndex: 0 },

  // Movies - Medium
  { id: 'q36', category: 'movies', difficulty: 'Medium', type: 'mcq', questionText: 'Who directed the movie "Jurassic Park"?', options: ['George Lucas', 'James Cameron', 'Steven Spielberg', 'Christopher Nolan'], correctOptionIndex: 2 },
  { id: 'q37', category: 'movies', difficulty: 'Medium', type: 'mcq', questionText: 'Which movie features the character Captain Jack Sparrow?', options: ['The Lord of the Rings', 'Star Wars', 'Pirates of the Caribbean', 'The Avengers'], correctOptionIndex: 2 },
  { id: 'q63', category: 'movies', difficulty: 'Medium', type: 'mcq', questionText: 'What is the name of the fictional African country in "Black Panther"?', options: ['Genovia', 'Wakanda', 'Zamunda', 'Elbonia'], correctOptionIndex: 1 },
  { id: 'q91', category: 'movies', difficulty: 'Medium', type: 'mcq', questionText: 'Which film features the line, "Here\'s looking at you, kid."?', options: ['Gone with the Wind', 'Citizen Kane', 'Casablanca', 'The Maltese Falcon'], correctOptionIndex: 2 },
  { id: 'q128', category: 'movies', difficulty: 'Medium', type: 'mcq', questionText: 'What is the highest-grossing film of all time (unadjusted for inflation)?', options: ['Titanic', 'Avatar', 'Avengers: Endgame', 'Star Wars: The Force Awakens'], correctOptionIndex: 1 },
  { id: 'q129', category: 'movies', difficulty: 'Medium', type: 'mcq', questionText: 'Which actor played the Joker in "The Dark Knight"?', options: ['Jack Nicholson', 'Jared Leto', 'Heath Ledger', 'Joaquin Phoenix'], correctOptionIndex: 2 },
  
  // Movies - Hard
  { id: 'q38', category: 'movies', difficulty: 'Hard', type: 'mcq', questionText: 'Which film won the first Academy Award for Best Picture?', options: ['The Jazz Singer', 'Wings', 'Metropolis', 'Sunrise'], correctOptionIndex: 1 },
  { id: 'q39', category: 'movies', difficulty: 'Hard', type: 'mcq', questionText: 'In "The Matrix", what color pill does Neo take?', options: ['Red', 'Blue', 'Green', 'Yellow'], correctOptionIndex: 0 },
  { id: 'q64', category: 'movies', difficulty: 'Hard', type: 'mcq', questionText: 'Who directed the "The Lord of the Rings" trilogy?', options: ['George Lucas', 'James Cameron', 'Peter Jackson', 'Christopher Nolan'], correctOptionIndex: 2 },
  { id: 'q92', category: 'movies', difficulty: 'Hard', type: 'mcq', questionText: 'In "Pulp Fiction", what is in the mysterious briefcase?', options: ['Diamonds', 'Gold', 'The soul of Marsellus Wallace', 'It is never revealed'], correctOptionIndex: 3 },
  { id: 'q130', category: 'movies', difficulty: 'Hard', type: 'mcq', questionText: 'Which film by Alfred Hitchcock was the first to be filmed in Technicolor?', options: ['Vertigo', 'Psycho', 'Rope', 'The Birds'], correctOptionIndex: 2 },
  { id: 'q131', category: 'movies', difficulty: 'Hard', type: 'mcq', questionText: 'Which foreign language film was the first to win the Academy Award for Best Picture?', options: ['Crouching Tiger, Hidden Dragon', 'Life is Beautiful', 'Parasite', 'Roma'], correctOptionIndex: 2 }
];

export const leaderboard: LeaderboardEntry[] = [
  { rank: 1, user: { id: '1', username: 'QuizMaster', avatar: '1' }, totalScore: 1250 },
  { rank: 2, user: { id: '3', username: 'JaneDoe', avatar: '3' }, totalScore: 1100 },
  { rank: 3, user: { id: '4', username: 'CodeNinja', avatar: '4' }, totalScore: 950 },
  { rank: 4, user: { id: '2', username: 'PlayerOne', avatar: '2' }, totalScore: 800 },
];

export const quizResults: Quiz[] = [
    {id: 'r1', userId: '2', score: 4, totalQuestions: 5, date: '2023-10-26T10:00:00Z', category: 'Science', difficulty: 'Easy', questions: [], answers: []},
    {id: 'r2', userId: '2', score: 3, totalQuestions: 5, date: '2023-10-25T14:30:00Z', category: 'History', difficulty: 'Medium', questions: [], answers: []},
    {id: 'r3', userId: '3', score: 5, totalQuestions: 5, date: '2023-10-26T11:00:00Z', category: 'Science', difficulty: 'Hard', questions: [], answers: []},
];
