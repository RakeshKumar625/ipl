import { players } from '../data/players';

// Priority Levels:
// 1: Nationality / Broad Origin
// 2: Overseas / Indian split
// 3: Playing role
// 4: Batting/Bowling style
// 5: IPL franchise history
// 6: Leadership
// 7: Achievements
// 8: Skills (Batting/Bowling/Fielding)
// 9: Career milestones
// 10: Rare identifiers

export const questions = [
  // PRIORITY 1 & 2: ORIGIN
  { id: 'q_ind', group: 'origin', priority: 2, text: 'This player is an Indian cricketer.', attribute: 'nationality', match: (val) => val === 'Indian' },
  { id: 'q_overseas', group: 'origin', priority: 2, text: 'This player is an overseas player.', attribute: 'nationality', match: (val) => val !== 'Indian' },
  { id: 'q_aus_int', group: 'nationality', priority: 1, text: 'This player has represented Australia internationally.', attribute: 'nationality', match: (val) => val === 'Australian' },
  { id: 'q_eng_int', group: 'nationality', priority: 1, text: 'This player has represented England internationally.', attribute: 'nationality', match: (val) => val === 'English' },
  { id: 'q_sa_int', group: 'nationality', priority: 1, text: 'This player has represented South Africa internationally.', attribute: 'nationality', match: (val) => val === 'South African' },
  { id: 'q_nz_int', group: 'nationality', priority: 1, text: 'This player has represented New Zealand internationally.', attribute: 'nationality', match: (val) => val === 'New Zealand' },
  { id: 'q_wi_int', group: 'nationality', priority: 1, text: 'This player has represented West Indies internationally.', attribute: 'nationality', match: (val) => val === 'West Indian' },
  { id: 'q_afg_int', group: 'nationality', priority: 1, text: 'This player has represented Afghanistan internationally.', attribute: 'nationality', match: (val) => val === 'Afghan' },
  { id: 'q_sl_int', group: 'nationality', priority: 1, text: 'This player has represented Sri Lanka internationally.', attribute: 'nationality', match: (val) => val === 'Sri Lankan' },
  { id: 'q_pak_int', group: 'nationality', priority: 1, text: 'This player has represented Pakistan internationally.', attribute: 'nationality', match: (val) => val === 'Pakistani' },
  { id: 'q_ban_int', group: 'nationality', priority: 1, text: 'This player has represented Bangladesh internationally.', attribute: 'nationality', match: (val) => val === 'Bangladeshi' },
  
  // PRIORITY 3: ROLE
  { id: 'q_batter', group: 'role', priority: 3, text: 'This player is primarily a batsman.', attribute: 'role', match: (val) => val.includes('Batter') && !val.includes('Allrounder') && !val.includes('Wicketkeeper') },
  { id: 'q_bowler', group: 'role', priority: 3, text: 'This player is primarily a bowler.', attribute: 'role', match: (val) => val.includes('Bowler') && !val.includes('Allrounder') },
  { id: 'q_allrounder', group: 'role', priority: 3, text: 'This player is an all-rounder.', attribute: 'role', match: (val) => val.includes('Allrounder') },
  { id: 'q_wk_batter', group: 'role', priority: 3, text: 'This player is a wicketkeeper batsman.', attribute: 'role', match: (val) => val.includes('Wicketkeeper') },

  // PRIORITY 4: STYLE
  { id: 'q_bat_right', group: 'batting', priority: 4, text: 'This player bats right-handed.', attribute: 'battingStyle', match: (val) => val.includes('Right-hand') },
  { id: 'q_bat_left', group: 'batting', priority: 4, text: 'This player bats left-handed.', attribute: 'battingStyle', match: (val) => val.includes('Left-hand') },
  { id: 'q_bowl_right_fast', group: 'bowling', priority: 4, text: 'This player bowls right-arm fast.', attribute: 'bowlingStyle', match: (val) => val.includes('Right-arm') && (val.includes('fast') || val.includes('medium')) },
  { id: 'q_bowl_left_fast', group: 'bowling', priority: 4, text: 'This player bowls left-arm fast.', attribute: 'bowlingStyle', match: (val) => val.includes('Left-arm') && (val.includes('fast') || val.includes('medium')) },
  { id: 'q_bowl_right_spin', group: 'bowling', priority: 4, text: 'This player bowls right-arm spin.', attribute: 'bowlingStyle', match: (val) => val.includes('Right-arm') && (val.includes('Slow') || val.includes('break') || val.includes('Legbreak') || val.includes('orthodox')) },
  { id: 'q_bowl_left_spin', group: 'bowling', priority: 4, text: 'This player bowls left-arm spin.', attribute: 'bowlingStyle', match: (val) => val.includes('Left-arm') && (val.includes('Slow') || val.includes('orthodox') || val.includes('chinaman') || val.includes('break')) },

  // PRIORITY 5: TEAMS
  { id: 'q_t_mi', group: 'franchise', priority: 5, text: 'This player has played for Mumbai Indians.', attribute: 'teams', match: (val) => val.includes('MI') },
  { id: 'q_t_csk', group: 'franchise', priority: 5, text: 'This player has played for Chennai Super Kings.', attribute: 'teams', match: (val) => val.includes('CSK') },
  { id: 'q_t_rcb', group: 'franchise', priority: 5, text: 'This player has played for Royal Challengers Bengaluru.', attribute: 'teams', match: (val) => val.includes('RCB') },
  { id: 'q_t_kkr', group: 'franchise', priority: 5, text: 'This player has played for Kolkata Knight Riders.', attribute: 'teams', match: (val) => val.includes('KKR') },
  { id: 'q_t_rr', group: 'franchise', priority: 5, text: 'This player has played for Rajasthan Royals.', attribute: 'teams', match: (val) => val.includes('RR') },
  { id: 'q_t_srh', group: 'franchise', priority: 5, text: 'This player has played for Sunrisers Hyderabad.', attribute: 'teams', match: (val) => val.includes('SRH') || val.includes('Deccan') },
  { id: 'q_t_dc', group: 'franchise', priority: 5, text: 'This player has played for Delhi Capitals.', attribute: 'teams', match: (val) => val.includes('DC') || val.includes('DD') },
  { id: 'q_t_pbks', group: 'franchise', priority: 5, text: 'This player has played for Punjab Kings.', attribute: 'teams', match: (val) => val.includes('PBKS') || val.includes('KXIP') },
  { id: 'q_t_gt', group: 'franchise', priority: 5, text: 'This player has played for Gujarat Titans.', attribute: 'teams', match: (val) => val.includes('GT') },
  { id: 'q_t_lsg', group: 'franchise', priority: 5, text: 'This player has played for Lucknow Super Giants.', attribute: 'teams', match: (val) => val.includes('LSG') },
  { id: 'q_one_franchise', group: 'franchise', priority: 9, text: 'This player has played for only one IPL franchise.', attribute: 'teams', match: (val) => val.length === 1 },
  { id: 'q_changed_teams', group: 'franchise', priority: 6, text: 'This player has changed IPL teams multiple times.', attribute: 'teams', match: (val) => val.length > 2 },

  // PRIORITY 6: LEADERSHIP
  { id: 'q_captained', group: 'leadership', priority: 6, text: 'This player has captained an IPL team.', attribute: 'isCaptain', match: (val) => val === true },

  // PRIORITY 7: ACHIEVEMENTS
  { id: 'q_won_ipl', group: 'achievements', priority: 7, text: 'This player has won the IPL trophy.', attribute: 'hasIPLTitle', match: (val) => val === true },
  { id: 'q_won_multiple', group: 'achievements', priority: 7, text: 'This player has won multiple IPL trophies.', attribute: 'skills', match: (val) => (val || []).includes('Multiple Titles') },
  { id: 'q_won_orange', group: 'achievements', priority: 7, text: 'This player has won the Orange Cap.', attribute: 'orangeCap', match: (val) => val === true },
  { id: 'q_won_purple', group: 'achievements', priority: 7, text: 'This player has won the Purple Cap.', attribute: 'purpleCap', match: (val) => val === true },
  { id: 'q_century', group: 'achievements', priority: 7, text: 'This player has scored an IPL century.', attribute: 'skills', match: (val) => (val || []).includes('Century') || (val || []).includes('Multiple Centuries') },
  { id: 'q_multiple_centuries', group: 'achievements', priority: 7, text: 'This player has scored multiple IPL centuries.', attribute: 'skills', match: (val) => (val || []).includes('Multiple Centuries') },
  { id: 'q_hat_trick', group: 'achievements', priority: 7, text: 'This player has taken a hat-trick in the IPL.', attribute: 'skills', match: (val) => (val || []).includes('Hat-trick') },
  { id: 'q_100_wickets', group: 'achievements', priority: 7, text: 'This player has taken more than 100 IPL wickets.', attribute: 'skills', match: (val) => (val || []).includes('100+ Wickets') },
  { id: 'q_3000_runs', group: 'achievements', priority: 7, text: 'This player has scored more than 3000 IPL runs.', attribute: 'skills', match: (val) => (val || []).includes('3000+ Runs') },

  // PRIORITY 8: SKILLS
  { id: 'q_aggressive', group: 'skills', priority: 8, text: 'This player is known for aggressive batting.', attribute: 'skills', match: (val) => (val || []).includes('Aggressive') },
  { id: 'q_power_hitting', group: 'skills', priority: 8, text: 'This player is known for power hitting.', attribute: 'skills', match: (val) => (val || []).includes('Power Hitter') },
  { id: 'q_anchor', group: 'skills', priority: 8, text: 'This player is known for anchor innings.', attribute: 'skills', match: (val) => (val || []).includes('Anchor') },
  { id: 'q_opener', group: 'skills', priority: 8, text: 'This player usually opens the batting.', attribute: 'skills', match: (val) => (val || []).includes('Opener') },
  { id: 'q_middle_order', group: 'skills', priority: 8, text: 'This player usually bats in the middle order.', attribute: 'skills', match: (val) => (val || []).includes('Middle Order') },
  { id: 'q_finishes', group: 'skills', priority: 8, text: 'This player usually finishes innings in the death overs.', attribute: 'skills', match: (val) => (val || []).includes('Finisher') },
  { id: 'q_powerplay_bowl', group: 'skills', priority: 8, text: 'This player usually bowls in the powerplay.', attribute: 'skills', match: (val) => (val || []).includes('Powerplay Bowler') || (val || []).includes('Powerplay Wickets') },
  { id: 'q_death_bowl', group: 'skills', priority: 8, text: 'This player is known for death-over bowling.', attribute: 'skills', match: (val) => (val || []).includes('Death Bowler') },
  { id: 'q_swing', group: 'skills', priority: 8, text: 'This player is known for swing bowling.', attribute: 'skills', match: (val) => (val || []).includes('Swing Bowler') },
  { id: 'q_yorkers', group: 'skills', priority: 8, text: 'This player is known for yorkers.', attribute: 'skills', match: (val) => (val || []).includes('Yorkers') || (val || []).includes('Yorker King') },
  { id: 'q_spin_var', group: 'skills', priority: 8, text: 'This player is known for spin variations.', attribute: 'skills', match: (val) => (val || []).includes('Spin Wizard') || (val || []).includes('Mystery Spin') },
  { id: 'q_slower_balls', group: 'skills', priority: 8, text: 'This player is famous for slower balls.', attribute: 'skills', match: (val) => (val || []).includes('Slower Balls') },
  { id: 'q_bouncers', group: 'skills', priority: 8, text: 'This player is famous for bouncers.', attribute: 'skills', match: (val) => (val || []).includes('Bouncers') },
  { id: 'q_heli', group: 'skills', priority: 9, text: 'This player is famous for helicopter shots.', attribute: 'skills', match: (val) => (val || []).includes('Helicopter Shot') },
  { id: 'q_switch', group: 'skills', priority: 9, text: 'This player is famous for switch hits.', attribute: 'skills', match: (val) => (val || []).includes('Switch Hit') || (val || []).includes('Reverse Sweep') || (val || []).includes('360 Degree') },
  { id: 'q_athletic', group: 'skills', priority: 9, text: 'This player is famous for fast fielding or spectacular catches.', attribute: 'skills', match: (val) => (val || []).includes('Best Fielder') || (val || []).includes('Athletic') },

  // PRIORITY 9: CAREER
  { id: 'q_under_25', group: 'career', priority: 9, text: 'This player is under 25 years old.', attribute: 'ageGroup', match: (val) => val === 'Under 25' },
  { id: 'q_above_35', group: 'career', priority: 9, text: 'This player is above 35 years old.', attribute: 'ageGroup', match: (val) => val === '35+' || val === '40+' },
  { id: 'q_jersey_10', group: 'career', priority: 10, text: 'This player has a jersey number below 10.', attribute: 'jerseyNumber', match: (val) => val < 10 },
  { id: 'q_jersey_50', group: 'career', priority: 10, text: 'This player has a jersey number above 50.', attribute: 'jerseyNumber', match: (val) => val > 50 }
];

export class AkinatorEngine {
  constructor() {
    this.candidates = [...players].map(p => ({ ...p, probability: 1.0 / players.length }));
    this.askedQuestions = new Set();
    this.lastYesGroup = null;
  }

  getBestQuestion() {
    const availableQuestions = questions.filter(q => !this.askedQuestions.has(q.id));
    if (availableQuestions.length === 0) return null;

    let bestQuestion = availableQuestions[0];
    let bestScore = Infinity;

    const activeCandidates = this.candidates.filter(c => c.probability > 0);
    const totalActive = activeCandidates.length;

    // If only 1 candidate remains but we still have questions, we should keep asking 
    // to satisfy the 8-question minimum requirement.
    // Instead of random questions, let's ask "confirming" questions where the answer is YES 
    // for this specific candidate to make the AI look extremely smart!
    if (totalActive === 1) {
      const candidate = activeCandidates[0];
      const confirmingQuestions = availableQuestions.filter(q => q.match(candidate[q.attribute]));
      
      if (confirmingQuestions.length > 0) {
        const related = confirmingQuestions.find(q => q.group === this.lastYesGroup);
        return related || confirmingQuestions[Math.floor(Math.random() * confirmingQuestions.length)];
      }
      
      // Fallback if no confirming questions left
      return availableQuestions[Math.floor(Math.random() * availableQuestions.length)];
    }
    
    if (totalActive === 0) {
      return availableQuestions[Math.floor(Math.random() * availableQuestions.length)];
    }

    for (const q of availableQuestions) {
      let yesCount = 0;
      for (const candidate of activeCandidates) {
        if (q.match(candidate[q.attribute])) {
          yesCount++;
        }
      }
      
      // Skip completely useless questions (unless it's the last few)
      if ((yesCount === 0 || yesCount === totalActive) && availableQuestions.length > 5) {
        continue; 
      }

      const difference = Math.abs(yesCount - (totalActive / 2));
      
      // Base score incorporates how close it is to a 50/50 split (lower difference is better)
      // Plus a penalty for lower priority (higher priority number = penalty)
      // We also add AI ENTROPY (0 to 1.5) to introduce slight randomness so identical games branch differently!
      const entropy = Math.random() * 1.5;
      let score = difference + (q.priority * 1.5) + entropy;
      
      // HUGE boost for questions that belong to the same category as the last 'Yes' answer
      // This creates the dynamic linked question chains requested by the user
      if (this.lastYesGroup && q.group === this.lastYesGroup) {
        score -= 20; // Massive boost to stay on topic
      }
      
      if (score < bestScore) {
        bestScore = score;
        bestQuestion = q;
      }
    }

    // Fallback if all questions evaluated to yesCount === 0 (all skipped)
    if (bestScore === Infinity) {
      return availableQuestions[0];
    }

    return bestQuestion;
  }

  answerQuestion(questionId, answer) {
    this.askedQuestions.add(questionId);
    const question = questions.find(q => q.id === questionId);
    if (!question) return;

    if (answer === 'Yes') {
      this.lastYesGroup = question.group;
    } else if (answer === 'No' && this.lastYesGroup === question.group) {
      // Don't clear it, we might want to ask another question in this group (e.g. if not Australia, maybe England?)
    }

    let totalProb = 0;
    
    // Store original probabilities in case the user answers inconsistently and eliminates EVERYONE
    const originalProbs = this.candidates.map(c => c.probability);

    this.candidates.forEach(candidate => {
      if (candidate.probability === 0) return;

      const isMatch = question.match(candidate[question.attribute]);
      
      let multiplier = 1.0;
      if (answer === 'Yes') {
        multiplier = isMatch ? 2.5 : 0.0;
      } else if (answer === 'No') {
        multiplier = isMatch ? 0.0 : 2.5;
      } else if (answer === 'Maybe') {
        multiplier = isMatch ? 1.5 : 0.5;
      } else if (answer === 'Don\'t Know') {
        multiplier = 1.0;
      }

      candidate.probability *= multiplier;
      totalProb += candidate.probability;
    });

    // If totalProb is 0, it means the user's answer just mathematically eliminated every single remaining player.
    // This happens if they guess inconsistently. To prevent the game from breaking, we ignore the elimination.
    if (totalProb === 0) {
      this.candidates.forEach((candidate, i) => {
        candidate.probability = originalProbs[i];
      });
    } else {
      this.candidates.forEach(candidate => {
        candidate.probability /= totalProb;
      });
    }
    
    this.candidates.sort((a, b) => b.probability - a.probability);
  }

  eliminatePrediction(playerId) {
    const candidate = this.candidates.find(c => c.id === playerId);
    if (candidate) {
      candidate.probability = 0;
    }
    
    // Renormalize remaining
    let totalProb = 0;
    this.candidates.forEach(c => totalProb += c.probability);
    
    if (totalProb > 0) {
      this.candidates.forEach(c => {
        c.probability /= totalProb;
      });
    }
    this.candidates.sort((a, b) => b.probability - a.probability);
  }

  getTopPrediction() {
    return this.candidates[0];
  }
}
