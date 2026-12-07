899

Tue Oct 12 2021 10:55:05 GMT+0100 (GMT+01:00)

 dns slave zone convert

dom = example.com # convert text format zone file to raw named - compilezone - f raw - F text - o $ { dom }.text $ { dom } $ { dom } # convert text format zone file to raw named - compilezone - f text - F raw - o $ { dom }.raw $ { dom } $ { dom }

