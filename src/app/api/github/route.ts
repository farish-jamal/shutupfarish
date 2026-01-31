import { NextResponse } from 'next/server';

const GITHUB_USERNAME = 'farish-jamal';
const GITHUB_GRAPHQL_API = 'https://api.github.com/graphql';

export async function GET() {
    try {
        const headers: HeadersInit = {
            'Content-Type': 'application/json',
        };

        // Add token if available
        if (process.env.GITHUB_TOKEN) {
            headers['Authorization'] = `bearer ${process.env.GITHUB_TOKEN}`;
        } else {
            console.warn('GitHub API: No token provided, using fallback data');
            return getFallbackData();
        }

        // Calculate date range - exactly 1 year ending today
        const today = new Date();
        const oneYearAgo = new Date(today);
        oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);

        // GraphQL query to get contribution data
        const query = `
      query($username: String!, $from: DateTime!, $to: DateTime!) {
        user(login: $username) {
          contributionsCollection(from: $from, to: $to) {
            contributionCalendar {
              totalContributions
              weeks {
                contributionDays {
                  contributionCount
                  date
                }
              }
            }
          }
        }
      }
    `;

        const response = await fetch(GITHUB_GRAPHQL_API, {
            method: 'POST',
            headers,
            body: JSON.stringify({
                query,
                variables: {
                    username: GITHUB_USERNAME,
                    from: oneYearAgo.toISOString(),
                    to: today.toISOString(),
                },
            }),
        });

        if (!response.ok) {
            throw new Error(`GitHub API responded with ${response.status}`);
        }

        const data = await response.json();

        if (data.errors) {
            console.error('GitHub GraphQL errors:', data.errors);
            throw new Error('GraphQL query failed');
        }

        const calendar = data.data?.user?.contributionsCollection?.contributionCalendar;

        if (!calendar) {
            throw new Error('No contribution data returned');
        }

        // Process the contribution data
        const contributions: any[] = [];
        let weekIndex = 0;

        calendar.weeks.forEach((week: any) => {
            week.contributionDays.forEach((day: any, dayIndex: number) => {
                const count = day.contributionCount;

                // Map count to level (0-4) for visualization
                let level = 0;
                if (count > 0) level = 1;
                if (count >= 3) level = 2;
                if (count >= 6) level = 3;
                if (count >= 10) level = 4;

                contributions.push({
                    date: day.date,
                    count,
                    level,
                    week: weekIndex,
                    day: dayIndex,
                });
            });
            weekIndex++;
        });

        console.log(`GitHub API: Fetched ${calendar.totalContributions} contributions for ${GITHUB_USERNAME}`);

        return NextResponse.json({
            username: GITHUB_USERNAME,
            totalContributions: calendar.totalContributions,
            contributions,
            startDate: oneYearAgo.toISOString().split('T')[0],
            endDate: today.toISOString().split('T')[0],
        });

    } catch (error) {
        console.error('GitHub API error:', error);
        return getFallbackData();
    }
}

function getFallbackData() {
    // Generate realistic-looking fallback data
    const contributions = [];
    const today = new Date();
    const startDate = new Date(today);
    startDate.setDate(startDate.getDate() - 364);

    // Adjust to Sunday
    const startDayOfWeek = startDate.getDay();
    startDate.setDate(startDate.getDate() - startDayOfWeek);

    let totalCount = 0;

    for (let week = 0; week < 53; week++) {
        for (let day = 0; day < 7; day++) {
            const currentDate = new Date(startDate);
            currentDate.setDate(currentDate.getDate() + (week * 7) + day);

            // Generate semi-realistic contribution pattern
            // More on weekdays, less on weekends
            const isWeekend = day === 0 || day === 6;
            const baseChance = isWeekend ? 0.3 : 0.7;
            const hasContribution = Math.random() < baseChance;

            let count = 0;
            if (hasContribution) {
                count = Math.floor(Math.random() * 12) + 1;
            }

            let level = 0;
            if (count > 0) level = 1;
            if (count >= 3) level = 2;
            if (count >= 6) level = 3;
            if (count >= 10) level = 4;

            totalCount += count;

            contributions.push({
                date: currentDate.toISOString().split('T')[0],
                count,
                level,
                week,
                day,
            });
        }
    }

    return NextResponse.json({
        username: GITHUB_USERNAME,
        totalContributions: totalCount,
        contributions,
        isFallback: true,
    });
}
