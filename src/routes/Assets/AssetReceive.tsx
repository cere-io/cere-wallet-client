import { observer } from 'mobx-react-lite';
import { Stack, Typography, useIsMobile } from '@cere-wallet/ui';
import { AssetReceiveFaq, AssetReceiveTopAlert, WalletAddress } from '~/components';
import { FEATURE_FLAGS } from '~/constants';
import { useAccountStore, useAssetStore, useNetworkStore } from '~/hooks';

const polygonUsdc = '0x3c499c542cef5e3811e1192ce70d8cc03d5c3359';

const AssetReceive = () => {
  const isMobile = useIsMobile();
  const { account } = useAccountStore();
  const assets = useAssetStore();
  const { network } = useNetworkStore();

  if (!account) {
    return <></>;
  }

  // Match the built-in asset, not a custom token with the same symbol or bridged USDC.e.
  const showFunding =
    FEATURE_FLAGS.polygonUsdcFunding &&
    network?.chainId === '0x89' &&
    assets.list.some(({ ticker, address }) => ticker === 'USDC' && address?.toLowerCase() === polygonUsdc);

  return (
    <Stack display="grid" gridTemplateColumns="repeat(9, 1fr)" rowGap={2} columnGap={4}>
      <Stack gridColumn={isMobile ? '1/10' : '1/6'} spacing={1}>
        <AssetReceiveTopAlert />
        <Typography fontWeight="bold">Copy address</Typography>
        <WalletAddress address={account.address} />
      </Stack>
      <Stack gridColumn={isMobile ? '1/10' : '6/10'} spacing={3}>
        <AssetReceiveFaq showFunding={showFunding} />
      </Stack>
    </Stack>
  );
};

export default observer(AssetReceive);
