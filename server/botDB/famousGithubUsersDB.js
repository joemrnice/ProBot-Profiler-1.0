function mapGithubUsersDB(db) {
  const result = {};

  // Iterate through each category in the JSON object
  for (const category in db) {
    if (Array.isArray(db[category])) {
      // Handle categories containing user objects or string arrays
      result[category] = db[category].map((item, index) => {
        if (typeof item === 'object' && item !== null) {
          // For user objects, return structured details
          return {
            index: index + 1,
            username: item.username || 'N/A',
            description: item.description || 'No description available',
            notable_projects: item.notable_projects || [],
            followers: item.followers || 0
          };
        } else {
          // For string arrays (e.g., help, default), return as is
          return {
            index: index + 1,
            content: item
          };
        }
      });
    }
  }

  return result;
}

// Example usage with githubUsersDB
const githubUsersDB = {
  "trending_developers": [
    {
      "username": "torvalds👨‍🔬",
      "description": "Creator of Linux and Git, a legendary figure in open-source software development.",
      "notable_projects": ["Linux", "Git"],
      "followers": 191000
    },
    {
      "username": "yyx990803👨‍🔬",
      "description": "Creator of Vue.js, a popular JavaScript framework for building user interfaces.",
      "notable_projects": ["Vue.js", "Vite"],
      "followers": 95400
    },
    {
      "username": "gaearon👨‍🔬",
      "description": "Co-creator of Redux and a key contributor to React, widely used in web development.",
      "notable_projects": ["Redux", "React"],
      "followers": 84800
    }
  ],
  "most_active_contributors": [
    {
      "username": "paulmillr👨‍🔬",
      "description": "Known for maintaining lists of most active GitHub users and contributing to various open-source projects.",
      "notable_projects": ["active.md", "top-github-users"],
      "followers": 1500
    },
    {
      "username": "JakeWharton👨‍🔬",
      "description": "A prolific contributor to Android development tools and libraries.",
      "notable_projects": ["ButterKnife", "Timber"],
      "followers": 66100
    },
    {
      "username": "bradtraversy👨‍🔬",
      "description": "Educator and developer known for his tutorials on web development technologies.",
      "notable_projects": ["Traversy Media", "Vanillawebprojects"],
      "followers": 66900
    }
  ],
  "influential_developers": [
    {
      "username": "kailashnadh👨‍🔬",
      "description": "CTO of Zerodha, contributor to projects involving AI and machine learning in finance.",
      "notable_projects": ["Zerodha Tech", "Kite Connect"],
      "followers": 1200
    },
    {
      "username": "florian👨‍🔬",
      "description": "Founder of GDevelop, an open-source game development software.",
      "notable_projects": ["GDevelop", "4ian"],
      "followers": 800
    },
    {
      "username": "jan-dedobbeleer👨‍🔬",
      "description": "Creator of oh-my-posh, a popular command-line tool for developers.",
      "notable_projects": ["oh-my-posh", "posh-git"],
      "followers": 1500
    }
  ],
  "notable_profiles": [
    {
      "username": "carlosalexandrobecker👨‍🔬",
      "description": "Site Reliability Engineer with contributions to thousands of projects, known for his work in distributed systems.",
      "notable_projects": ["TOTV Labs", "Various open-source contributions"],
      "followers": 1000
    },
    {
      "username": "vadimmakeev👨‍🔬",
      "description": "Founder of the @web-standards-ru community and creator of the Shower Presentation Engine.",
      "notable_projects": ["Shower", "Web Standards"],
      "followers": 1700
    },
    {
      "username": "jakeArchibald👨‍🔬",
      "description": "Developer advocate at Google, known for his work on web performance and service workers.",
      "notable_projects": ["Service Worker API", "HTTP/203 podcast"],
      "followers": 8600
    }
  ],
  "help": [
    "Welcome to the GitHub Users Resource Engine!",
    "Available categories:",
    "trending_developers - Developers currently trending on GitHub",
    "most_active_contributors - Users with the highest number of contributions",
    "influential_developers - Developers who have made significant impacts in their fields",
    "notable_profiles - Profiles of developers with unique or standout contributions",
    "Use these categories to explore famous GitHub users and their work."
  ],
  "default": [
    "Category not found. Please try one of the available categories.",
    "Type 'help' for a list of available categories."
  ]
};

// Example: Log the mapped output
//console.log(JSON.stringify(mapGithubUsersDB(githubUsersDB), null, 2));

export {githubUsersDB, mapGithubUsersDB};