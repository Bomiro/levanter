FROM quay.io/lyfe00011/md:beta
WORKDIR /root/LyFE/
COPY . /tmp/build-context
RUN git clone https://github.com/itsmeehhh/levanter-xd.git /root/LyFE/ && rm -rf /tmp/build-context
RUN yarn install
CMD ["npm", "start"]
