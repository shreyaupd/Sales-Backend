import { Request, Response } from "express";
import { prisma } from "../lib/prisma.js";

export const addSales = async (req: Request, res: Response) => {
  try {
    const { agentName, amountSold, deals } = req.body;

    console.log("Creating sale with:", { agentName, amountSold, deals });

    const newSale = await prisma.sale.create({
      data: {
        agentName,
        amountSold,
        deals,
      },
    });

    console.log("Sale created:", newSale); // ✅ Debug log

    res.status(201).json({
      message: "Sale added successfully",
      data: newSale,
    });
  } catch (error) {
    console.error("Full error details:", error); // ✅ Better error logging
    res.status(500).json({
      error: "Failed to add sale",
    //   details: error instanceof Error ? error.message : String(error), // For error details
    });
  }
};

//since multiple records can be added for the same agentin db so,(groupBy aggregates the records per agent) based on that aggregation total rank is generated.
export const getLeaderboard = async(req: Request, res: Response) => {
    try {
        const leaderboard = await prisma.sale.groupBy({
            by: ['agentName'],
            _sum: {
                amountSold: true,
                deals: true
            },
            _count:{
                id: true
            },
            orderBy: {
                _sum: {
                    amountSold: 'desc'
                }
            }
        });

        //ranks with ties handling
        let currentRank = 1;
        const formattedLeaderboard = leaderboard.map((agent, index) => {
            // If same amount as previous, keep same rank
            if (index > 0 && (agent._sum.amountSold ?? 0) === (leaderboard[index - 1]._sum.amountSold ?? 0)) {
                // currentRank stays the same (tied)
            } else {
                currentRank = index + 1; // Otherwise, rank = position
            }
            
            return {
                rank: currentRank,
                agentName: agent.agentName,
                totalAmountSold: agent._sum.amountSold ?? 0, 
                totalDeals: agent._sum.deals ?? 0,
                numberOfSales: agent._count.id //no of rows for that agent in db
            };
        });

        res.status(200).json({
            message: "Leaderboard fetched successfully",
            data: formattedLeaderboard
        });
    } catch (error) {
        console.error("Error fetching leaderboard:", error);
        res.status(500).json({ 
            error: "Failed to fetch leaderboard",
            details: error instanceof Error ? error.message : String(error)
        });
    }
}