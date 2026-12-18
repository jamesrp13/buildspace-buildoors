import { VStack, Text, Button } from "@chakra-ui/react"
import { ReactNode, useCallback } from "react"

export const StakeOptionsDisplay = ({
  isStaking,
  stakeTime,
  stakeRewards,
}: {
  isStaking: boolean
  stakeTime: string
  stakeRewards: number
}) => {
  const handleStake = useCallback(() => {}, [])

  const handleUnstake = useCallback(() => {}, [])

  const handleRedeem = useCallback(() => {}, [])

  return (
    <VStack
      bgColor="containerBg"
      borderRadius="20px"
      padding="20px 40px"
      spacing={5}
    >
      <Text
        bgColor="containerBgSecondary"
        padding="4px 8px"
        borderRadius="20px"
        color="bodyText"
        as="b"
        fontSize="sm"
      >
        {isStaking ? `${stakeTime}` : "READY TO STAKE"}
      </Text>
      <VStack spacing={-1}>
        <Text color="white" as="b" fontSize="4xl">
          {isStaking ? `${stakeRewards} $BLD` : "0 $BLD"}
        </Text>
      </VStack>
      {isStaking ? (
        <Button onClick={handleRedeem} bgColor="buttonGreen" width="200px">
          <Text as="b">Redeem $BLD</Text>
        </Button>
      ) : (
        <Text color="bodyText" as="b">
          Earn $BLD by Staking
        </Text>
      )}
      <Button
        onClick={isStaking ? handleUnstake : handleStake}
        bgColor="buttonGreen"
        width="200px"
      >
        <Text as="b">{isStaking ? "Unstake buildoor" : "Stake buildoor"}</Text>
      </Button>
    </VStack>
  )
}
